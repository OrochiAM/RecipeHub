export default function Card({ recipe }) {
  return (
    <div className="card">
      <div className="tags-rating">{recipe.tags}</div>
      <img src={recipe.image} alt="" />
      <p className="title">{recipe.title}</p>
      <div className="time-author">
        <p>
          {recipe.totalMinutes}mins by {recipe.author}
        </p>
      </div>
    </div>
  );
}
