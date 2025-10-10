import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import pool from './db.js';
import path from 'path'
import { fileURLToPath } from 'url';

//Cargando variables de entorno
dotenv.config();

// Configuracion de servidor
const app = express();
const PORT = 5000; // process.env.PORT 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Constantes de regex para validacion
const regexNombre = /^[a-zA-Z]{3,20}$/
const regexUsuario = /^[a-zA-Z][0-9]{3,20}$/
const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

//Middlewares
app.use('/src', express.static(path.join(__dirname, 'src')))
app.use('/publicaciones', express.static(path.join(__dirname, 'publicaciones')))

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(cors())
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
    const {nombre, apellido, correo, usuario, contra, proviene} = req.body
    const perfil = req.file
  
    //Validaciones
    if(!nombre || nombre.length < 3 || !regexNombre.test(nombre)){
      res.json({error: "Tu nombre es muy corto o no es un nombre valido, minimo 3 caracteres y solo Letras"})
    }

    if(!apellido || apellido.length < 3 || !regexNombre.test(apellido)){
      res.json({error: "Tu apellido es muy corto o no es un apellido valido, minimo 3 caracteres y solo Letras"})
    }
    
    if(!usuario || usuario.length < 2 || !regexUsuario.test(usuario)){
      res.json({error: "Tu Usuario es muy corto o no es un usuario valido, minimo 3 caracteres y solo Letras"})
    }
    
    if(!contra || contra.length < 8){
      res.json({error: "Tu contraseña es muy corta, minimo 8 caracteres"})
    }

    if(!correo || correo.length < 11 || regexEmail.test(correo)){
      res.json({error: "Tu correo es muy corto o no es un correo valido, minimo 11 caracteres"})
    }


    //Hacemos el insert
    const [rows] = await pool.query("INSERT INTO usuarios (Nombre, Apellido, Foto, Email, NombreUsuario, Contrasena, Proviene) values (?, ?, ?, ?, ?, ?, ?);", [nombre, apellido, perfil.filename, correo, usuario, contra, proviene])
    res.json({jp:rows})

  } catch (error) {
    res.json({error: `Hubo un error al registrarte ${error}`})
  }

})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})