function Card({ image, title, price }) {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <h2>₹{price}</h2>
    </div>
  );
}

export default Card;