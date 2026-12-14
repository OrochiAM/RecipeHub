import icons from '../utils/tagIcons.js';

export default function Tags({ tags, variation }) {
  if (variation == 'with-text') {
    return (
      <div className="tags">
        {tags.map((t) => (
          <div className="tag">
            <img src={icons[t]} title={t.toUpperCase()} />
            <p>{t}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="tags">
      {tags.map((t) => (
        <img src={icons[t]} title={t.toUpperCase()} />
      ))}
    </div>
  );
}
