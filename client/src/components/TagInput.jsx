import icons from '../utils/tagIcons.js';
import { initCap } from '../utils/format.js';

const tagsArray = Object.entries(icons);

export default function TagInput({ tags, setTags }) {
  const handleTags = (tag) => {
    setTags(tags.includes(tag) ? tags.filter((t) => t != tag) : [...tags, tag]);
    console.log(tags);
  };

  return (
    <div className="tag-input">
      {tagsArray.map((t) => (
        <label className="input-label" key={t[0]}>
          <div className="tag-title">
            <img src={t[1]} alt="" />
            {initCap(t[0])}
          </div>

          <input
            type="checkbox"
            name="tag-input"
            checked={tags.includes(t[0])}
            onChange={() => handleTags(t[0])}
          />
        </label>
      ))}
    </div>
  );
}
