import StarFilledImg from '../assets/tags/starFilled.svg';
import StarNoFillImg from '../assets/tags/starNoFill.svg';

export default function Stars({ rating }) {
  const positions = [];

  for (let i = 1; i <= 5; i++) {
    positions[i - 1] = i <= rating ? true : false;
  }

  return (
    <div className="stars" title={`${rating}/5`}>
      {positions.map((p) => (
        <img src={p ? StarFilledImg : StarNoFillImg} />
      ))}
    </div>
  );
}
