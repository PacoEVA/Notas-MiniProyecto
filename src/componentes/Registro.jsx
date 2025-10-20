import React from "react";
import { Link } from 'react-router-dom';
import "../estilos/registro.css";

export default function Registro() {
  async function Enviar(datos) {
    try {
      const respuesta = await fetch("http://localhost:5000/registro", {
        method: "POST",
        body: datos,
      });

      const resultado = await respuesta.json();
      if(resultado.success){
        window.location.href = resultado.redirect
      } else{
        window.location.href = resultado.redirect
      }

    } catch (error) {
      console.log(error);
    }
  }

  const envio = (e) => {
    e.preventDefault()
    const formulario = document.getElementById("formulario");
    let form = new FormData(formulario)
    Enviar(form)
  };

  return (
    <div className="contenedor-regitro-div">
      <h1 id="titulo-regitro">Formulario de Registro</h1>
      <div className="contenedor-registro">
        <div className="contenedor-1">
          <img id="logo-registro" src="src/assets/Notas.jpeg" alt="Logo de notas" />
        </div>

        <div className="contenedor-2">
          <p>
            ¡Registrate para logear y para que puedas recibir noticias sobre
            cambios futuros!
          </p>
          <form onSubmit={envio} id="formulario">
            <label htmlFor="nombre">
              Nombre
              <input type="text" name="nombre" id="nombre" required />
            </label>
            

            <label htmlFor="apellido">
              Apellido
              <input type="text" name="apellido" id="apellido" required />
            </label>

            <label htmlFor="foto">
              Foto de perfil
              <input type="file" name="foto" id="foto" required />
            </label>

            <label htmlFor="correo">
              Correo electrónico
              <input
                type="email"
                name="correo"
                id="correo"
                placeholder="Correo electronico @"
                required
              />
            </label>

            <label htmlFor="usuario">
              Usuario
              <input type="text" name="usuario" id="usuario" required />
            </label>

            <label htmlFor="contra">
              Contraseña
              <input type="password" name="contra" id="contra" required />
            </label>

            <input
              type="text"
              name="proviene"
              id="proviene"
              value="LOCAL"
              hidden
            />

            <div className="boton">
              <button type="submit" id="registrar">
                Registrarme
              </button>
            </div>
          </form>

          <Link to="/login" id="inicio-sesion-link">¿Ya tienes cuenta? Inicia sesión.</Link>
        </div>
      </div>
    </div>
  );
}