import Logos from './Logos.jsx';
import IntroVideo from './IntroVideo.jsx';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__text">
        <h1 className="serif">
          I’m <em>Alysa</em>, a product designer who makes{' '}
          <mark>complicated, <span className="nowrap">high pressure</span> moments for users feel{' '}calm.</mark>
        </h1>
        <p>I’ve done it for sales teams, payments operators, and most recently personal injury lawyers using AI agents at Supio.</p>
        <p>Currently open for full-time roles in SF.</p>
        <Logos />
      </div>
      <IntroVideo />
    </section>
  );
}
