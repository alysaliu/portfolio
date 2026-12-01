import { useEffect, useRef, useState } from 'react';
import posthog, { isPostHogConfigured } from '../posthog.js';
import { portfolioLogger } from '../posthog-logs.js';

const SRC = 'assets/intro.mp4?v=2';
const POSTER = 'assets/intro-poster-640.jpg';
const CAPTIONS = 'assets/intro.vtt?v=1';
const isPhone = () => window.matchMedia('(max-width: 600px)').matches;

// Play state and live captions for one <video>. Captions render as text below the
// video instead of on top of it. When the video ends it goes back to its thumbnail.
function useIntroPlayer(videoRef, onEnded) {
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [caption, setCaption] = useState('');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const track = video.textTracks[0];
    if (track) track.mode = 'hidden';
    const onCue = () => setCaption(track.activeCues[0]?.text ?? '');
    const onPlay = () => { setPlaying(true); setStarted(true); };
    const onPause = () => setPlaying(false);
    const onEnd = () => {
      setStarted(false);
      setCaption('');
      video.load();
      if (track) track.mode = 'hidden';
      onEnded?.();
    };
    track?.addEventListener('cuechange', onCue);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnd);
    return () => {
      track?.removeEventListener('cuechange', onCue);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnd);
    };
  }, [videoRef, onEnded]);

  const toggle = () => {
    const video = videoRef.current;
    if (video.paused) {
      if (isPostHogConfigured) posthog.capture('intro_video_started');
      portfolioLogger.info('intro video playback requested', { control: 'play' });
      video.play();
    } else video.pause();
  };

  return { playing, started, caption, toggle };
}

function PlayButton({ playing, onClick }) {
  return (
    <button className="play" onClick={onClick} aria-label={playing ? 'Pause introduction video' : 'Play introduction video'}>
      <svg className="icon-play" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <svg className="icon-pause" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </button>
  );
}

// Slides the content down and fades it before closing (see .lightbox.is-closing)
// Each letter rises slightly in turn, in a gentle wave every few seconds, to draw the
// eye to the caption. Screen readers get the plain text (see index.css .wave).
function WaveText({ text }) {
  return (
    <span className="wave" aria-label={text}>
      {text.split(' ').map((word, w, words) => {
        const start = words.slice(0, w).join(' ').length + (w ? 1 : 0); // letter index for the stagger
        return (
          <span key={w} className="wave__word" aria-hidden="true">
            {[...word].map((ch, i) => <span key={i} style={{ '--i': start + i }}>{ch}</span>)}
            {w < words.length - 1 && ' '}
          </span>
        );
      })}
    </span>
  );
}

const closeOverlay = (dialog) => {
  if (!dialog?.open) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { dialog.close(); return; }
  dialog.classList.add('is-closing');
  setTimeout(() => { dialog.close(); dialog.classList.remove('is-closing'); }, 280);
};

// Phones: the video plays in an overlay, in a large circle with captions below.
// Closing (✕, tapping outside, Esc) or reaching the end pauses it and closes.
function IntroOverlay({ dialogRef, videoRef }) {
  const close = () => closeOverlay(dialogRef.current);
  const { playing, started, caption, toggle } = useIntroPlayer(videoRef, close);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox intro-overlay"
      aria-label="Introduction video"
      onClose={() => videoRef.current?.pause()}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('lightbox__inner')) close(); }}
    >
      <div className="lightbox__inner">
        <div className={`intro-overlay__player${playing ? ' is-playing' : ''}${started ? ' has-started' : ''}`}>
          <div className="intro-overlay__circle" onClick={toggle}>
            <video ref={videoRef} className="avatar__video" src={SRC} poster={POSTER} playsInline preload="none">
              <track kind="captions" src={CAPTIONS} srcLang="en" label="English" />
            </video>
          </div>
          <PlayButton playing={playing} onClick={toggle} />
          <p className="intro-overlay__captions" aria-live="off">{caption && <span>{caption}</span>}</p>
        </div>
        <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}

export default function IntroVideo() {
  const videoRef = useRef(null);
  const dialogRef = useRef(null);
  const overlayVideoRef = useRef(null);
  const { playing, started, caption, toggle } = useIntroPlayer(videoRef);

  // Desktop: play in place. Phones: the hero is a compact pill, and tapping it opens
  // the overlay and starts the video from the beginning.
  const onTap = (e) => {
    e.stopPropagation();
    if (!isPhone()) { toggle(); return; }
    const dialog = dialogRef.current;
    if (dialog.open) return;
    dialog.showModal();
    const video = overlayVideoRef.current;
    video.currentTime = 0;
    if (isPostHogConfigured) posthog.capture('intro_video_started', { surface: 'mobile_overlay' });
    video.play();
  };

  return (
    <>
      <div className={`hero__intro${playing ? ' is-playing' : ''}${started ? ' has-started' : ''}`} onClick={onTap}>
        <div className="avatar">
          <video ref={videoRef} className="avatar__video" src={SRC} poster={POSTER} playsInline preload="metadata">
            <track kind="captions" src={CAPTIONS} srcLang="en" label="English" />
          </video>
        </div>
        <PlayButton playing={playing} onClick={onTap} />
        <div className="intro-text">
          <p className="serif intro-caption"><em><WaveText text="Let me introduce myself!" /></em></p>
          <p className="captions" aria-live="off">{caption && <span>{caption}</span>}</p>
        </div>
      </div>
      <IntroOverlay dialogRef={dialogRef} videoRef={overlayVideoRef} />
    </>
  );
}
