import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Registro from './Registro';
import Inicio from './Inicio';
import Error from './error';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />   {/* ruta raíz */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/error/:code" element={<Error />} />

        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App
