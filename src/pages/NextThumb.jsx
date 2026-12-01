// "Up next" thumbnail: the same gradient and screenshot as the project's card on the
// landing page, cropped to the footer card. Gray at rest, color on hover, like the landing cards.
const THUMBS = {
  ledger: { img: 'assets/work/instant-ledger-1200.jpg', ground: 'linear-gradient(180deg, #2d5d8c 0%, #173a60 50%, #0b2340 100%)' },
  rhythm: { img: 'assets/work/rhythm-1200.jpg', ground: 'linear-gradient(180deg, #9a88b0 0%, #4a3878 50%, #1e1447 100%)' },
  'case-file-syncing': { img: 'assets/work/case-file-syncing-screen.png', ground: 'linear-gradient(180deg, #5f74a8 0%, #2b3f73 50%, #15214a 100%)' },
};

export default function NextThumb({ project }) {
  const t = THUMBS[project];
  return (
    <div className="rcs-next__thumb" style={{ background: t.ground }}>
      <div className={`rcs-next__shot rcs-next__shot--${project}`}>
        <img src={t.img} alt="" loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
