

import AvatarImagen from "./AvatarImagen";
import EtiquetaTag from "./EtiquetaTag";
import Boton from "./Boton";

function TarjetaUsuario({ imagen, nombre, rol, descripcion, tags, activo }) {
  function handleVerPerfil() {
    alert(`Abriendo perfil de ${nombre}`);
  }

  function handleMensaje() {
    alert(`Enviando mensaje a ${nombre}`);
  }

  return (
    <div className="tarjeta">
      {/* Indicador de estado */}
      <div className={`estado-badge ${activo ? "activo" : "inactivo"}`}>
        {activo ? "Disponible" : "Ocupado"}
      </div>

      {/* Imagen: pasamos src y nombre al componente hijo */}
      <AvatarImagen src={imagen} nombre={nombre} />

      {/* Texto */}
      <h2 className="tarjeta-nombre">{nombre}</h2>
      <p className="tarjeta-rol">{rol}</p>
      <p className="tarjeta-descripcion">{descripcion}</p>

      {/* Tags: mapeamos el array y creamos un EtiquetaTag por cada elemento */}
      {/* La prop "key" es obligatoria cuando se renderiza una lista */}
      <div className="tags-container">
        {tags.map((tag) => (
          <EtiquetaTag key={tag} texto={tag} />
        ))}
      </div>

      {/* Botones: pasamos funciones como props */}
      <div className="botones-container">
        <Boton texto="Ver perfil"  onClick={handleVerPerfil} variante="primario"    />
        <Boton texto="Mensaje"     onClick={handleMensaje}   variante="secundario"  />
      </div>
    </div>
  );
}

export default TarjetaUsuario;