 import "../styles/Bienvenida.css"
 
 function Bienvenida({ nombre, activo }) {
 return (
 <div className="card">
 <h1>Hola, {nombre}</h1> 

 {/* Renderizado condicional */}
 {activo
 ? <span className="badge green">Activo</span>
 : <span className="badge red">Inactivo</span>
 }
 </div>
 )
 }

 function App() {
 return (
 <>
 <Bienvenida nombre="Ana" activo={true} />
 <Bienvenida nombre="Carlos" />
 </>
 )
 }

export default App