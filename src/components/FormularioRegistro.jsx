import { useState } from "react";
import styles from "./FormularioRegistro.module.css";

export default function FormularioRegistro() {
  const [campos, setCampos] = useState({
    nombre: "",
    email: "",
    password: "",
  });

  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCampos({ ...campos, [name]: value });
    setErrores({ ...errores, [name]: "" });
  };

  const validar = () => {
    const nuevosErrores = {};
    if (!campos.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    if (!campos.email.trim()) nuevosErrores.email = "El correo es obligatorio";
    if (!campos.password) nuevosErrores.password = "La contraseña es obligatoria";
    else if (campos.password.length < 6) nuevosErrores.password = "Mínimo 6 caracteres";
    return nuevosErrores;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const erroresEncontrados = validar();
    if (Object.keys(erroresEncontrados).length > 0) {
      setErrores(erroresEncontrados);
      return;
    }
    alert(`¡Registro exitoso! Bienvenido, ${campos.nombre}`);
  };

  return (
    <div className={styles.contenedor}>
      <h2>Registro</h2>
      <form onSubmit={handleSubmit}>

        <div className={styles.campo}>
          <label>Nombre</label>
          <input
            type="text"
            name="nombre"
            value={campos.nombre}
            onChange={handleChange}
            placeholder="Tu nombre"
          />
          {errores.nombre && <span className={styles.error}>{errores.nombre}</span>}
        </div>

        <div className={styles.campo}>
          <label>Correo electrónico</label>
          <input
            type="email"
            name="email"
            value={campos.email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
          />
          {errores.email && <span className={styles.error}>{errores.email}</span>}
        </div>

        <div className={styles.campo}>
          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={campos.password}
            onChange={handleChange}
            placeholder="Mínimo 6 caracteres"
          />
          {errores.password && <span className={styles.error}>{errores.password}</span>}
        </div>

        <button type="submit">Registrarse</button>
      </form>
    </div>
  );
}