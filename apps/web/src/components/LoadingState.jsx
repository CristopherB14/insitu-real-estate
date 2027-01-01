export default function LoadingState({ slow, error }) {
  if (error === "unavailable") {
    return (
      <div className="state-box" role="alert">
        <p className="state-title">No pudimos conectar con el servidor.</p>
        <p>Probá de nuevo en un minuto. Si sigue así, avisame por LinkedIn y lo reviso.</p>
        <button className="state-retry" onClick={() => window.location.reload()}>
          Reintentar
        </button>
      </div>
    );
  }
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="state-title">Cargando propiedades…</p>
      {slow && (
        <p>
          La demo corre en un servidor gratuito que se duerme cuando nadie la usa. La primera carga
          puede tardar hasta un minuto; después va rápido.
        </p>
      )}
    </div>
  );
}
