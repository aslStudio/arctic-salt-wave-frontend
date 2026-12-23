import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Reveal } from '../../components/Reveal';
import { sinePath, WaveRibbon } from '../../components/WaveRibbon';
import { useInView } from '../../hooks/useInView';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaQuery';
import { storyRibbon, storyStages } from '../../mocks/content';
import type { StoryStage } from '../../types';
import styles from './Story.module.scss';

const desktopWave = sinePath({ y: 60, amp: 34, half: 180 });
const mobileWave = sinePath({ y: 40, amp: 20, half: 120 });

const MOBILE_TRACK = 980;
const MOBILE_STEP = 240; // ширина карточки 220 + зазор 20

function Stage({ stage, index }: { stage: StoryStage; index: number }) {
  return (
    <article className={styles.stage} style={{ '--i': index } as CSSProperties}>
      <div className={styles.media}>
        <img src={stage.image} alt={stage.title} loading="lazy" decoding="async" />
      </div>
      <span className={styles.stageCap}>
        {stage.index} · {stage.title}
      </span>
      <b className={styles.accent}>{stage.accent}</b>
      <p className={styles.text}>{stage.text}</p>
    </article>
  );
}

/** Мобильная лента: сама плавно листается по этапам туда-обратно, пока пользователь не возьмёт управление. */
function MobileTrack() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [manual, setManual] = useState(false);
  const [stagesRef, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || manual || reducedMotion || !inView) return;
    let step = 0;
    let dir = 1;
    const id = window.setInterval(() => {
      const max = el.scrollWidth - el.clientWidth;
      const lastStep = Math.ceil(max / MOBILE_STEP);
      step += dir;
      if (step >= lastStep || step <= 0) dir *= -1;
      el.scrollTo({ left: Math.min(step * MOBILE_STEP, max), behavior: 'smooth' });
    }, 3200);
    return () => window.clearInterval(id);
  }, [manual, reducedMotion, inView]);

  const takeOver = () => setManual(true);

  return (
    <>
      <div
        ref={scrollerRef}
        className={styles.scroller}
        onPointerDown={takeOver}
        onTouchStart={takeOver}
        onWheel={takeOver}
        tabIndex={0}
        aria-label="Этапы истории, листаются горизонтально"
      >
        <div className={styles.track} style={{ width: MOBILE_TRACK }}>
          <WaveRibbon
            items={storyRibbon}
            height={80}
            fixedWidth={MOBILE_TRACK}
            buildPath={mobileWave}
            strokeWidth={26}
            fontSize={10}
            letterSpacing={3}
            speed={29}
          />
          <div ref={stagesRef} className={[styles.stages, inView && styles.stagesVisible].filter(Boolean).join(' ')}>
            {storyStages.map((s, i) => (
              <Stage key={s.id} stage={s} index={i} />
            ))}
          </div>
        </div>
      </div>
      <p className={[styles.hint, manual && styles.hintHidden].filter(Boolean).join(' ')}>Листайте вбок →</p>
    </>
  );
}

export function Story() {
  const isMobile = useIsMobile();
  const [stagesRef, inView] = useInView<HTMLDivElement>({ threshold: 0.25 });

  return (
    <section className={styles.story} id="story">
      <Reveal className={styles.head}>
        <span className={styles.cap}>Как рождается соль</span>
        <h2 className={styles.title}>Наша история</h2>
      </Reveal>

      {isMobile ? (
        <MobileTrack />
      ) : (
        <>
          {/* волна движется при прокрутке страницы + медленный собственный дрейф */}
          <WaveRibbon
            items={storyRibbon}
            height={120}
            buildPath={desktopWave}
            strokeWidth={48}
            fontSize={15}
            letterSpacing={3}
            speed={12}
            scrollFactor={0.6}
          />
          {/* этапы появляются по очереди */}
          <div ref={stagesRef} className={[styles.grid, styles.stages, inView && styles.stagesVisible].filter(Boolean).join(' ')}>
            {storyStages.map((s, i) => (
              <Stage key={s.id} stage={s} index={i} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
