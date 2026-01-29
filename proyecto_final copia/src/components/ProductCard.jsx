import { useState } from "react";
import {Link} from "react-router-dom" ;
export function ProductCard({ item }) {
  const [isFav, setIsFav] = useState(false);

  return (
    <article className="card">
      <Link to={`/producto/${item.id}`}>
      <img src={item.image} alt={item.name} />
      </Link>

      <button
        className={`fav-btn ${isFav ? "active" : ""}`}
        onClick={() => setIsFav(!isFav)}
      >
        ♥
      </button>

      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <strong>{item.price} € / noche</strong>
      
    </article>
  );
}
