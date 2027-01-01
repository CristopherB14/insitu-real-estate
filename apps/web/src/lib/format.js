const TYPE_LABELS = {
  DEPARTMENT: "Departamento",
  HOUSE: "Casa",
  PH: "PH",
  OFFICE: "Oficina",
  LOCAL: "Local",
  LOT: "Lote",
  OTHER: "Otro",
};

export const typeLabel = (type) => TYPE_LABELS[type] ?? type;

export const operationLabel = (operation) => (operation === "RENT" ? "Alquiler" : "Venta");

/** Prices come from Postgres DECIMAL as strings. Sales are in USD, rents in ARS per month. */
export function formatPrice(price, operation) {
  const value = Number(price);
  if (!Number.isFinite(value)) return "Consultar";
  const currency = operation === "RENT" ? "ARS" : "USD";
  const formatted = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
  return operation === "RENT" ? `${formatted} / mes` : formatted;
}

export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><rect width="400" height="260" fill="#e5e7eb"/><path d="M150 170l40-50 30 35 20-22 40 37z" fill="#9ca3af"/><circle cx="250" cy="95" r="14" fill="#9ca3af"/></svg>'
  );

export const coverImage = (property) => property?.photos?.[0]?.path || PLACEHOLDER_IMAGE;
