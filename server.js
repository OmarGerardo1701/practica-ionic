const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
.then(()=>console.log("✅ Conectado a MongoDB"))
.catch(err=>console.log(err));

const personaSchema = new mongoose.Schema({
  nombre:String,
  apellido:String,
  edad:Number,
  correo:String,
  telefono:String,
  ciudad:String
},{timestamps:true});

const Persona = mongoose.model('Persona', personaSchema);

app.get('/personas', async(req,res)=>{
  const personas = await Persona.find();
  res.json(personas);
});

app.post('/personas', async(req,res)=>{
  const nueva = new Persona(req.body);
  const guardada = await nueva.save();
  res.json(guardada);
});

app.listen(3000,()=>{
  console.log("🚀 Servidor en http://localhost:3000");
});