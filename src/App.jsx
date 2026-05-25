import TarjetaUsuario from "./components/TarjetaUsuario.jsx";
import FormularioRegistro from "./components/FormularioRegistro.jsx";
import "./App.css";

// Los datos viven en el padre
// El padre los distribuye a cada tarjeta via props
const usuarios = [
  {
    id: 1,
    imagen: "https://i.pravatar.cc/150?img=47",
    nombre: "Ana García",
    rol: "Frontend Developer",
    descripcion: "Especialista en interfaces accesibles y animaciones CSS. 4 años de experiencia.",
    tags: ["React", "CSS", "Figma"],
    activo: true,
  },
  {
    id: 2,
    imagen: "https://i.pravatar.cc/150?img=12",
    nombre: "Luis Pérez",
    rol: "UI/UX Designer",
    descripcion: "Diseño centrado en el usuario con enfoque en sistemas de diseño escalables.",
    tags: ["Figma", "Tailwind", "Motion"],
    activo: false,
  },
  {
    id: 3,
    imagen: "https://i.pravatar.cc/150?img=32",
    nombre: "Sara López",
    rol: "QA Engineer",
    descripcion: "Testing automatizado y aseguramiento de calidad en proyectos ágiles.",
    tags: ["Cypress", "Jest", "Playwright"],
    activo: true,
  },
];

function App() {
  return (
    <main className="app">
      <h1 className="titulo-principal">Equipo de Desarrollo</h1>
      <div className="grid-tarjetas">
        {/* Mapeamos el array de usuarios y creamos una TarjetaUsuario por cada uno */}
        {/* Spread operator {...usuario} pasa todas las propiedades como props de golpe */}
        {usuarios.map((usuario) => (
          <TarjetaUsuario key={usuario.id} {...usuario} />
        ))}
      </div>
      <FormularioRegistro />
    </main>
  );
}

export default App;