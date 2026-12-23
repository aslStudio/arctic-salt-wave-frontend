import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { useElementWidth } from '../../hooks/useElementWidth';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import styles from './WaveRibbon.module.scss';

export interface WavePaths {
  /** Путь, по которому идёт лента и текст. */
  d: string;
  /** Тонкая линия-«эхо» над лентой (как в макете героя). */
  guide?: string;
}

interface Props {
  items: string[];
  /** Высота svg в px; ширина берётся из контейнера (или из fixedWidth). */
  height: number;
  /** Строит путь под текущую ширину — так волна не растягивается и текст не искажается. */
  buildPath: (width: number) => WavePaths;
  strokeWidth: number;
  fontSize: number;
  letterSpacing: number;
  /** Скорость дрейфа текста, px/сек. */
  speed?: number;
  /** Насколько текст сдвигается от прокрутки страницы (px текста на 1px скролла). */
  scrollFactor?: number;
  fixedWidth?: number;
  className?: string;
}

const SEPARATOR = ' ✦ ';

export function WaveRibbon({
  items,
  height,
  buildPath,
  strokeWidth,
  fontSize,
  letterSpacing,
  speed = 28,
  scrollFactor = 0,
  fixedWidth,
  className,
}: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const pathId = `wave-${id}`;
  const [boxRef, measuredWidth] = useElementWidth<HTMLDivElement>(fixedWidth ?? 1440);
  const width = fixedWidth ?? measuredWidth;
  const reducedMotion = useReducedMotion();

  const pathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const oneRef = useRef<SVGTextElement>(null);
  const twoRef = useRef<SVGTextElement>(null);

  const [unitLength, setUnitLength] = useState(0);
  const [repeat, setRepeat] = useState(6);

  const unit = items.join(SEPARATOR).toUpperCase() + SEPARATOR;
  const { d, guide } = buildPath(width || 1);

  // Длина одного повтора фразы и количество повторов, чтобы текст покрывал весь путь + запас на цикл.
  useLayoutEffect(() => {
    let cancelled = false;
    const measure = () => {
      if (cancelled || !oneRef.current || !twoRef.current || !pathRef.current) return;
      const len = twoRef.current.getComputedTextLength() - oneRef.current.getComputedTextLength();
      if (len <= 0) return;
      const pathLen = pathRef.current.getTotalLength();
      setUnitLength(len);
      setRepeat(Math.ceil(pathLen / len) + 2);
    };
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      cancelled = true;
    };
  }, [unit, d, fontSize, letterSpacing]);

  // Анимация: равномерный дрейф + смещение от прокрутки. Пауза, когда лента вне экрана.
  useEffect(() => {
    const textPath = textPathRef.current;
    const box = boxRef.current;
    if (!textPath || !box || !unitLength) return;
    if (reducedMotion) {
      textPath.setAttribute('startOffset', '0');
      return;
    }

    let raf = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();

    const tick = (now: number) => {
      elapsed += Math.min(now - last, 64) / 1000;
      last = now;
      const shift = elapsed * speed + window.scrollY * scrollFactor;
      const offset = ((shift % unitLength) + unitLength) % unitLength;
      textPath.setAttribute('startOffset', String(-offset));
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(box);
    if (visible) start();

    return () => {
      stop();
      io.disconnect();
    };
  }, [unitLength, speed, scrollFactor, reducedMotion, boxRef]);

  const textProps = {
    fontSize,
    letterSpacing,
    fontWeight: 500,
    fontFamily: 'Jost, system-ui, sans-serif',
  } as const;

  return (
    <div ref={boxRef} className={[styles.box, className].filter(Boolean).join(' ')} style={{ height }} aria-hidden="true">
      <svg
        className={styles.svg}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        overflow="visible"
        focusable="false"
      >
        <defs>
          <path id={pathId} d={d} />
        </defs>
        {guide && <path className={styles.guide} d={guide} />}
        <path ref={pathRef} className={styles.ribbon} d={d} strokeWidth={strokeWidth} />
        <text className={styles.text} dy={fontSize * 0.35} {...textProps}>
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset="0">
            {unit.repeat(repeat)}
          </textPath>
        </text>
        {/* скрытые замеры длины одного повтора */}
        <text ref={oneRef} visibility="hidden" {...textProps}>
          {unit}
        </text>
        <text ref={twoRef} visibility="hidden" {...textProps}>
          {unit + unit}
        </text>
      </svg>
    </div>
  );
}

/* ---------- генераторы путей (координаты из макета, пересчитанные от ширины) ---------- */

/** Большая волна под героем на десктопе (макет: 1440 × 260). */
export const heroDesktopPath = (w: number): WavePaths => {
  const x = (k: number) => +(w * k).toFixed(1);
  const curve = (dy: number) =>
    `M-60 ${170 + dy} C ${x(0.12)} ${10 + dy}, ${x(0.26)} ${10 + dy}, ${x(0.38)} ${120 + dy} ` +
    `S ${x(0.6)} ${250 + dy}, ${x(0.74)} ${130 + dy} S ${x(0.92)} ${10 + dy}, ${w + 60} ${100 + dy}`;
  return { d: curve(0), guide: curve(-50) };
};

/** Волна, уходящая вверх вправо, на мобильном герое (макет: 390 × 200). */
export const heroMobilePath = (w: number): WavePaths => {
  const k = w / 390;
  const x = (v: number) => +(v * k).toFixed(1);
  return {
    d: `M-40 170 C ${x(30)} 120, ${x(90)} 185, ${x(160)} 130 S ${x(280)} 60, ${x(330)} 50 S ${x(400)} 30, ${x(440)} 25`,
    guide: `M-40 140 C ${x(30)} 90, ${x(90)} 155, ${x(160)} 100 S ${x(280)} 30, ${x(330)} 20`,
  };
};

/** Ровная синусоида из квадратичных сегментов (лента «Наша история»). */
export const sinePath =
  ({ y, amp, half, start = -40 }: { y: number; amp: number; half: number; start?: number }) =>
  (w: number): WavePaths => {
    let d = `M${start} ${y}`;
    let x = start;
    let sign = 1;
    while (x < w + half) {
      d += ` Q ${x + half / 2} ${y + amp * sign}, ${x + half} ${y}`;
      x += half;
      sign *= -1;
    }
    return { d };
  };
