import { useEffect, useRef, useState } from 'react';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const DELAY_MS = 2000; // let the screenshot show for a moment first

/**
 * The case study's hero video over the whole card, fit so none of it is cut off
 * (`ground` fills the bands above and below). 2 seconds after the card scrolls into
 * view it plays from the start and fades in over the screenshot; once out of view it
 * stops and fades back out. It only starts downloading the first time the card
 * comes into view. Skipped for people who turn off animations.
 */
export default function CardHeroVideo({ src, inView, ground = '#fff' }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false); // set the src only once needed
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (reduceMotion()) return undefined;
    const video = ref.current;
    if (inView) {
      setLoaded(true);
      if (!video) return undefined;
      const timer = setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
      }, DELAY_MS);
      return () => clearTimeout(timer);
    } else if (video) {
      video.pause();
      setPlaying(false);
    }
    return undefined;
  }, [inView, loaded]);

  if (reduceMotion()) return null;
  return (
    <>
    <video
      ref={ref}
      className={`card-hero${playing ? ' is-playing' : ''}`}
      src={loaded ? src : undefined}
      style={{ background: ground }}
      muted
      loop
      playsInline
      preload={loaded ? 'auto' : 'none'}
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
    />
    {/* Hairline edge so a white video still reads as a card on the white page */}
    <span className={`card-hero__edge${playing ? ' is-playing' : ''}`} aria-hidden="true" />
    </>
  );
}
