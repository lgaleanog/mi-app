// Componente de imagen con manejo de error
import AvatarImagen from "./AvatarImagen";

function AvatarImagen({ src, nombre }) {
  // Genera las iniciales: "Ana García" → "AG"
  const iniciales = nombre
    .split(" ")
    .map((palabra) => palabra[0])
    .join("")
    .toUpperCase();

  function manejarError(e) {
    // Si la imagen falla, ocultamos el img y mostramos el fallback
    e.target.style.display = "none";
    e.target.nextSibling.style.display = "flex";
  }

  return (
    <div className="avatar-wrapper">
      <img
        src={src}
        alt={`Avatar de ${nombre}`}
        className="avatar-img"
        onError={manejarError}
      />
      {/* Fallback: iniciales — oculto por defecto */}
      <div className="avatar-fallback" style={{ display: "none" }}>
        {iniciales}
      </div>
    </div>
  );
}

export default AvatarImagen;