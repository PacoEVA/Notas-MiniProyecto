import React from "react";
import FuzzyText from "./FuzzyText";
import { Link, useParams } from "react-router-dom";
import '../estilos/error.css'

export default function Error() {
  const errorList = [400,401,402,403,404,500,502]

  const {code} = useParams();

  if (!errorList.includes(code)) {
    console.log('wtfo')
  }

  return (
    <div className="error-contenedor">
      <FuzzyText baseIntensity={0.2} color="black" fontSize="100px">Pagina no encontrada </FuzzyText>
  
      <FuzzyText baseIntensity={0.2} color="black" fontSize="400px">{code}</FuzzyText>

      <Link id="error-link" to="/inicio">Volver al Inicio</Link>
    </div>
  );
}