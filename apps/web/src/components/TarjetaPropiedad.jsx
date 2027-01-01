import { Link } from "react-router-dom";
import "../styles/tarjeta.css";
import { coverImage, formatPrice, operationLabel, typeLabel } from "../lib/format";

export default function TarjetaPropiedad({ propiedad, isFavorite, onToggleFavorite }) {
  if (!propiedad) return null;

  return (
    <article className="card">
      <Link to={`/propiedades/${propiedad.id}`} className="card-link">
        <img src={coverImage(propiedad)} alt={propiedad.title} loading="lazy" />
      </Link>

      <button
        type="button"
        className={`favorite-btn ${isFavorite ? "active" : ""}`}
        onClick={onToggleFavorite}
        aria-pressed={Boolean(isFavorite)}
        aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
      >
        ♥
      </button>

      <div className="card-content">
        <span className="card-badge">{operationLabel(propiedad.operation)}</span>
        <h3>
          <Link to={`/propiedades/${propiedad.id}`}>{propiedad.title}</Link>
        </h3>
        <p>
          {typeLabel(propiedad.type)} · {propiedad.city}
        </p>
        <p className="card-meta">
          {[
            propiedad.m2_total && `${propiedad.m2_total} m²`,
            propiedad.bedrooms && `${propiedad.bedrooms} dorm.`,
            propiedad.bathrooms && `${propiedad.bathrooms} baños`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <p className="precio">{formatPrice(propiedad.price, propiedad.operation)}</p>
      </div>
    </article>
  );
}
