import { links } from '../data.js';

export default function Contact() {
  return (
    <section className="contact">
      <h2 className="serif">Let’s chat!</h2>
      <a className="contact__email" href={`mailto:${links.email}`}>{links.email}</a>
      <div className="contact__links">
        <a className="pill" href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a className="pill" href={links.resume} target="_blank" rel="noopener">Resume</a>
      </div>
    </section>
  );
}
