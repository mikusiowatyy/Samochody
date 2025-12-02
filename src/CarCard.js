function CarCard({ name, desc, img }) {
  return (
    <div className="car-card">
      <img src={img} alt={name} />
      <div className="card-content">
        <h3>{name}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

export default CarCard;