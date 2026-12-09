import BeginnerImg from '../assets/tags/beginner.svg';
import IntermediateImg from '../assets/tags/intermediate.svg';
import AdvancedImg from '../assets/tags/advanced.svg';
import VeganImg from '../assets/tags/vegan.svg';
import HalalImg from '../assets/tags/halal.svg';
import SpicyImg from '../assets/tags/spicy.svg';

const icons = {
  beginner: BeginnerImg,
  intermediate: IntermediateImg,
  advanced: AdvancedImg,
  spicy: SpicyImg,
  vegan: VeganImg,
  halal: HalalImg,
};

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
