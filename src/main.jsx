import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './estilos/index.css'
import App from './componentes/App.jsx'
import AuthVerificador from './componentes/AuthVerificador.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthVerificador>
          <App />
    </AuthVerificador>
  </StrictMode>
)
