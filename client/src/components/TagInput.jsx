import icons from '../utils/tagIcons.js';
console.log(icons);

const tagsArray = Object.entries(icons);

export default function TagInput({ tags, setTags }) {
  const handleTags = (tag) => {
    setTags(tags.includes(tag) ? tags.filter((t) => t != tag) : [...tags, tag]);
    console.log(tags);
  };

  return (
    <div className="tag-input">
      Q
      {tagsArray.map((t) => (
        <label className="input-label">
          <img src={t[1]} alt="" />
          {t[0]}
          <input
            type="checkbox"
            name="tag-input"
            onChange={() => handleTags(t[0])}
          />
        </label>
      ))}
    </div>
  );
}
