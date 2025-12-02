import './Restaurants.css'
const Restaurants = ({ restro }) => { 
  const info = restro.info;

  return (
    <div className="rest-card">
      <img
        src={`https://media-assets.swiggy.com/swiggy/image/upload/${info.cloudinaryImageId}`}
        alt={info.name}
        className="rest-img"
      />

      <h3 className="rest-name">{info.name}</h3>

      <p className="rest-cuisines">
        {info.cuisines.join(", ")}
      </p>

      <div className="rest-row">
        <span className="rest-rating">{info.avgRating}</span>
        <span className="rest-time">{info.sla.slaString}</span>
      </div>
    </div>
  );
};

export default Restaurants;
