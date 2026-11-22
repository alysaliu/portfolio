import { works } from '../data.js';
import InstantLedgerCard from './cards/InstantLedgerCard.jsx';
import RhythmCard from './cards/RhythmCard.jsx';
import CaseFileSyncingCard from './cards/CaseFileSyncingCard.jsx';

// Static card for projects without an animated card yet.
function WorkCard({ title, meta, card, href }) {
  return (
    <a href={href} className={`placeholder work work--feature work--${card}`}>
      <div className="work__caption">
        <h3 className="work__title serif">{title}</h3>
        <p className="work__meta">{meta}</p>
      </div>
    </a>
  );
}

const CARDS = {
  ledger: InstantLedgerCard,
  rhythm: RhythmCard,
  'case-file-syncing': CaseFileSyncingCard,
};

export default function Works() {
  return (
    <section id="work" className="section">
      <h2 className="serif">Selected works</h2>
      <div className="works">
        {works.map((w) => {
          const Card = CARDS[w.card];
          return Card ? <Card key={w.card} href={w.href} /> : <WorkCard key={w.card} {...w} />;
        })}
      </div>
    </section>
  );
}
