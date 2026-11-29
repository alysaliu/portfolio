import { useEffect, useRef, useState } from 'react';
import posthog, { isPostHogConfigured } from '../posthog.js';
import { portfolioLogger } from '../posthog-logs.js';

export default function IntroVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [caption, setCaption] = useState('');

  useEffect(() => {
    const video = videoRef.current;

    // Render captions below the video instead of on top of it
    const track = video.textTracks[0];
    if (track) track.mode = 'hidden';
    const onCue = () => setCaption(track.activeCues[0]?.text ?? '');
    track?.addEventListener('cuechange', onCue);

    const onPlay = () => { setPlaying(true); setStarted(true); };
    const onPause = () => setPlaying(false);
    // When the video finishes, go back to showing the thumbnail
    const onEnded = () => {
      setStarted(false);
      setCaption('');
      video.load();
      if (track) track.mode = 'hidden';
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);
    return () => {
      track?.removeEventListener('cuechange', onCue);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (video.paused) {
      if (isPostHogConfigured) posthog.capture('intro_video_started');
      portfolioLogger.info('intro video playback requested', { control: 'play' });
      video.play();
    } else video.pause();
  };

  return (
    <div className={`hero__intro${playing ? ' is-playing' : ''}${started ? ' has-started' : ''}`}>
      <div className="avatar" onClick={toggle}>
        <video
          ref={videoRef}
          className="avatar__video"
          src="assets/intro.mp4?v=2"
          poster="assets/intro-poster.jpg?v=2"
          playsInline
          preload="metadata"
        >
          <track kind="captions" src="assets/intro.vtt?v=1" srcLang="en" label="English" />
        </video>
      </div>
      <button className="play" onClick={toggle} aria-label={playing ? 'Pause introduction video' : 'Play introduction video'}>
        <svg className="icon-play" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <svg className="icon-pause" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      <div className="intro-text">
        <p className="serif intro-caption"><em>Let me introduce myself!</em></p>
        <p className="captions" aria-live="off">{caption && <span>{caption}</span>}</p>
      </div>
    </div>
  );
}
