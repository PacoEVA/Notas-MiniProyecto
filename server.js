/* global process */
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
//import pool from './db.js';
import path from 'path'
import { fileURLToPath } from 'url';
import cookieParser from 'cookie-parser';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import {ValidacionDatosUsuario} from './validaciones/registroUsuario.js'



//Cargando variables de entorno
dotenv.config();

// Configuracion de servidor
const app = express();
const PORT = 5000; // process.env.PORT 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


//Middlewares
app.use('/src', express.static(path.join(__dirname, 'src')))
app.use('/publicaciones', express.static(path.join(__dirname, 'publicaciones')))
app.use(cookieParser())

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//Subimos la imagen a publicaciones
const storage = multer.diskStorage({
  //Ubicamos la ruta de publicaciones
  destination: (req, file, funcionCall) => {
    funcionCall(null, path.join(__dirname, "publicaciones"))},

    //Le asignamos un nombre al archivo
    filename: (req, file, funcionCall) => {
      const nombreUnico = Date.now() + '-' + file.originalname
      funcionCall(null, nombreUnico)
    }
})

//Filtrar los archivos al servidor
const fileFilter = (req, file, funcionCall) => {
  const tiposValidos = ['image/png', 'image/jpg', 'image/jpeg', 'image/gif']

  //Si el tipo de la imagen no esta incluido dentro de la lista de tipos de imagen, entonces, devuelve un error
  if(tiposValidos.includes(file.mimetype)){
    funcionCall(null, true)
  } else{
    funcionCall(console.log("Formato no valido, ingrese un tipo de datos de estos [JPG, PNG, GIF]"), false)
  }
}
//Guardamos la imagen y definimos el tamaño maximo
const publi = multer({storage, fileFilter, limits: {
  fileSize: 5 * 1024 * 1024
}})




app.get('/', (req, res) => {
  res.json({ message: 'Welcome to NotasProyect API!' })
});

// app.post('/login', (req, res) => {
//   const {usuario, contra} = req.body;

//   console.log(`Usuario ${usuario}, contrase;a ${contra}`)
//   const [rows] = pool.query("SELECT 1 ")
    
// });

//Ruta para registrar al usuario
app.post('/registro', publi.single("foto"), async (req, res) =>{
  
  //Comprobamos si existe la foto de perfil
  if(!req.file)
    res.status(400).json({error: "Falto agregar la imagen o se agrego con un formato no valido"})

  //Si existe, reciimos los datos
  try {
  
    //Validaciones
    // const data = ValidacionDatosUsuario(req.body, req.file)

    // const {nombre, apellido, correo, usuario, contra} = data[0]
    // const {path} = data[1]

    //Hacemos el insert
    // const [rows] = await pool.query("INSERT INTO usuarios (Nombre, Apellido, Foto, Email, NombreUsuario, Contrasena, Proviene) values (?, ?, ?, ?, ?, ?, ?);", [nombre, apellido, path, correo, usuario, contra, proviene])
    // res.json({jp:rows})

    res.json({ok:"revisando"})

  } catch (error) {
    res.json({error: `Hubo un error al registrarte ${error}`})
  }

})

app.get('/google', (req, res) =>{
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=http://localhost:5000/auth/google/callback&response_type=code&scope=email%20profile&access_type=offline`)
})

app.get('/auth/google/callback', async (req, res) =>{
  const {code} = req.query

  try {
    
    const tokenResponse = await axios.post("https://oauth2.googleapis.com/token", {
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      code,
      grant_type: "authorization_code",
      redirect_uri: "http://localhost:5000/auth/google/callback",
    });

    const { access_token } = tokenResponse.data;

    const userResponse = await axios.get(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      { headers: { Authorization: `Bearer ${access_token}` } }
    );

    const infoUsuario = userResponse.data;

    const cargaJWT = {
      email: infoUsuario.email,
      usuario: infoUsuario.name,
      foto: infoUsuario.picture
    }

    const token = jwt.sign(cargaJWT, process.env.JWT_SECRET, {expiresIn: "1h"})

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 3600000,
      sameSite: "lax"
    })

    res.redirect("http://localhost:5173/inicio")

  } catch (error) {
    res.status(500).send(`Error al iniciar sesion con google: ${error}`)
  }
  })

app.get('/api/verify', (req, res) =>{
  const token = req.cookies.token
  if(!token) return res.status(401).send("No estas autorizado")

  try {
    const decodificado = jwt.decode(token, process.env.JWT_SECRET)
    res.json(decodificado)
  } catch (error) {
    res.status(500).send(`Hubo un error decodificando el token ${error}`)
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})