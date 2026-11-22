import { works } from '../data.js';
import InstantLedgerCard from './cards/InstantLedgerCard.jsx';
import RhythmCard from './cards/RhythmCard.jsx';
import CaseFileSyncingCard from './cards/CaseFileSyncingCard.jsx';
import CompactCard from './cards/CompactCard.jsx';

const ANIMATED = {
  ledger: InstantLedgerCard,
  rhythm: RhythmCard,
  'case-file-syncing': CaseFileSyncingCard,
};

// Title above the card; roles bottom-left and company + year bottom-right, below it.
function WorkItem({ card, id, title, company, year, roles, ...props }) {
  const Card = ANIMATED[card];
  return (
    <article className="work-item">
      <h3 className="work-item__title serif">{title}</h3>
      {Card ? <Card href={props.href} /> : <CompactCard title={title} {...props} />}
      <div className="work-item__foot">
        <p className="work-item__roles">{roles}</p>
        <p className="work-item__org">
          {company}
          <span className="work-item__year">{year}</span>
        </p>
      </div>
    </article>
  );
}

export default function Works() {
  return (
    <section id="work" className="section">
      <h2 className="serif">Selected works</h2>
      <div className="works">
        {works.map((w) => <WorkItem key={w.id ?? w.card} {...w} />)}
      </div>
    </section>
  );
}
