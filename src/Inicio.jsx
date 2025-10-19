import React, { useEffect, useState } from "react";

export default function Inicio(){
    const [usuario, setUsuario] = useState(null)

    useEffect(()=>{
         fetch('http://localhost:5000/api/verify', {
            credentials:"include"
         })
         .then(res => res.json())
         .then(data => setUsuario(data))
         .catch(() => setUsuario(null))

     }, [])

    if(!usuario) return <> <h1>Donde esta tu verificacion?</h1></>
    return (
        <>
        <h1>Bienvenido, {usuario.usuario}</h1>
        <h1>Bienvenido, {usuario.email}</h1>
        <h1>Bienvenido, {usuario.foto}</h1>
        </>
    )
} 