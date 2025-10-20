import React, { useContext } from "react";
import { AuthContext } from "../componentes/AuthContext";
import { Navigate } from "react-router-dom";

export default function Inicio(){
    const { user, loading } = useContext(AuthContext);
    const usuario = user
    
    if(loading) return <p>Cargando...</p>
    if(!user) return <Navigate to="/login"/>
    return (
        <>
        <h1>Bienvenido, {usuario.user.email}</h1>
        </>
    )
} 