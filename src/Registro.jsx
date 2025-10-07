import React from "react";
import { Link } from 'react-router-dom';
import "./login.css";

export default function Registro() {
  async function Enviar(datos) {
    try {
      const respuesta = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      const resultado = await respuesta.json();
      console.log(resultado);
    } catch (error) {
      console.log(error);
    }
  }

  const envio = (e) => {
    e.preventDefault();

    const usuarioForm = document.querySelector("#usuario").value;
    const contraForm = document.querySelector("#contra").value;
    if (usuarioForm && contraForm) {
      const datosForm = {
        usuario: usuarioForm,
        contra: contraForm
      }
      Enviar(datosForm);
    } else {
      console.log("fallo");
    }
  };

  return (
    <div>
      <h1>Registro-Notas</h1>
      <div className="contenedor">
        <img id="logo" src="src/assets/Notas.jpeg" alt="Logo de notas" />
        <form onSubmit={envio}>
          <input type="text" id="nombre" placeholder="Nombre" />
          <input type="text" id="apellido" placeholder="Apellido" />
          <input type="file" id="foto" placeholder="Foto de Perfil" />
          <input type="email" id="correo" placeholder="Correo electronico @" />
          <input type="text" id="usuario" placeholder="Usuario" />
          <input type="password" id="contra" placeholder="Contraseña" />
          <input type="text" id="proviene" value="LOCAL" hidden />

          <div className="boton">
            <button type="submit" id="registrar">
              Registrarme
            </button>
            {/* <button id="login">
              <svg
                className="w-[35px] h-[35px] text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12.037 21.998a10.313 10.313 0 0 1-7.168-3.049 9.888 9.888 0 0 1-2.868-7.118 9.947 9.947 0 0 1 3.064-6.949A10.37 10.37 0 0 1 12.212 2h.176a9.935 9.935 0 0 1 6.614 2.564L16.457 6.88a6.187 6.187 0 0 0-4.131-1.566 6.9 6.9 0 0 0-4.794 1.913 6.618 6.618 0 0 0-2.045 4.657 6.608 6.608 0 0 0 1.882 4.723 6.891 6.891 0 0 0 4.725 2.07h.143c1.41.072 2.8-.354 3.917-1.2a5.77 5.77 0 0 0 2.172-3.41l.043-.117H12.22v-3.41h9.678c.075.617.109 1.238.1 1.859-.099 5.741-4.017 9.6-9.746 9.6l-.215-.002Z"
                  clipRule="evenodd"
                />
              </svg>
            </button> */}
          </div>
        </form>

        <div className="enlaces">
          <Link to="/login">Inicia Sesion</Link>
        </div>
      </div>
    </div>
  );
}