import React from "react";
import { Link } from "react-router-dom";
import "./registro-copy.css";

export default function Registrocopy() {
  async function Enviar(datos) {
    try {
      const respuesta = await fetch("http://localhost:5000/registro", {
        method: "POST",
        body: datos,
      });

      const resultado = await respuesta.json();
      console.log(resultado);
    } catch (error) {
      console.log(error);
    }
  }

  // const envio = (e) => {
  //   e.preventDefault();
  //   const formulario = document.getElementById("formulario");
  //   let form = new FormData(formulario);
  //   Enviar(form);
  // };

 
}
