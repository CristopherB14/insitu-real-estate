import { Link, useParams } from "react-router-dom";
import LoadingState from "../components/LoadingState";
import { useApiResource } from "../hooks/useApiResource";
import { coverImage, formatPrice, operationLabel, typeLabel } from "../lib/format";

export default function DetallePropiedad() {
  const { id } = useParams();
  const { data: property, error, loading, slow } = useApiResource(`/properties/${id}`);

  if (error === "not-found") {
    return (
      <div className="container state-box">
        <p className="state-title">Esta propiedad ya no está publicada.</p>
        <Link to="/propiedades">Ver todas las propiedades</Link>
      </div>
    );
  }
  if (loading || error) {
    return (
      <div className="container">
        <LoadingState slow={slow} error={error} />
      </div>
    );
  }

  const facts = [
    ["Tipo", typeLabel(property.type)],
    ["Superficie total", property.m2_total && `${property.m2_total} m²`],
    ["Superficie cubierta", property.m2_covered && `${property.m2_covered} m²`],
    ["Dormitorios", property.bedrooms],
    ["Baños", property.bathrooms],
    ["Inmobiliaria", property.inmobiliaria?.name],
    ["Agente", property.agent?.name],
  ].filter(([, value]) => value);

  return (
    <div className="container property-detail">
      <Link to="/propiedades" className="back-link">← Volver al listado</Link>
      <img className="detail-cover" src={coverImage(property)} alt={property.title} />
      {property.photos?.length > 1 && (
        <div className="detail-gallery">
          {property.photos.slice(1).map((photo) => (
            <img key={photo.id} src={photo.path} alt="" loading="lazy" />
          ))}
        </div>
      )}
      <span className="card-badge">{operationLabel(property.operation)}</span>
      <h2>{property.title}</h2>
      <p className="precio">{formatPrice(property.price, property.operation)}</p>
      <p className="detail-address">
        {[property.address, property.city, property.country].filter(Boolean).join(", ")}
      </p>
      {property.description && <p>{property.description}</p>}
      <dl className="detail-facts">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {property.amenities && (
        <p>
          <strong>Amenities:</strong> {property.amenities}
        </p>
      )}
    </div>
  );
}
