import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// import pool from './db.js';
import path from 'path'
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = 5000; // process.env.PORT 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use('/src', express.static(path.join(__dirname, 'src')))

app.use(cors({
  origin: 'http://localhost:5173'
}));


app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.get('/', (req, res) => {
  res.json({ message: 'Welcome to NotasProyect API!' })
});

// app.post('/login', (req, res) => {
//   const {usuario, contra} = req.body;

//   console.log(`Usuario ${usuario}, contrase;a ${contra}`)
//   const [rows] = pool.query("SELECT 1 ")
    
// });


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})