function HotelCard(props) {
  return (
    <div className="hotel-card">
      <img src={props.image} alt={props.name} />

      <h2>🏨 {props.name}</h2>

      <p>{props.rating}</p>

      <p>📍 {props.location}</p>

      <p>💲{props.price} per night</p>

      <button>Book Now</button>
    </div>
  );
}

export default HotelCard;
