import express from 'express'
import cors from 'cors'
import fs from 'fs'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

const ARCHIVO_USUARIOS = './usuarios.json'
const ARCHIVO_PRODUCTOS = './productos.json'

function leerProductos() {
  if (!fs.existsSync(ARCHIVO_PRODUCTOS)) return []
  return JSON.parse(fs.readFileSync(ARCHIVO_PRODUCTOS, 'utf-8'))
}

function buscarProductos(nombre) {
   const productos = leerProductos()

    const resultados = productos.filter(producto => producto.nombre.toLowerCase().includes(nombre.toLowerCase()));
    return resultados;
}


function leerUsuarios() {
  if (!fs.existsSync(ARCHIVO_USUARIOS)) return []
  return JSON.parse(fs.readFileSync(ARCHIVO_USUARIOS, 'utf-8'))
}

function guardarUsuarios(usuarios) {
  fs.writeFileSync(ARCHIVO_USUARIOS, JSON.stringify(usuarios, null, 2))
}

app.get('/api/usuarios', (req, res) => {
  res.json(leerUsuarios())
})

app.get('/api/productos', (req, res) => {
  res.json(buscarProductos(req.query.nombre || ''))
})

app.post('/api/usuarios/registrar', (req, res) => {
  const { nombre, apellido, email, contraseña} = req.body

  if (!nombre || !apellido || !email || !contraseña) {
    return res.status(400).json({ error: 'Faltan datos' })
  }

  const usuarios = leerUsuarios()
  const usuario = { id: Date.now(), nombre, apellido, email, contraseña }
  usuarios.push(usuario)
  guardarUsuarios(usuarios)

  res.status(201).json(usuario)
})

app.post('/api/usuarios/iniciar-sesion', (req, res) => {
  const {email, contraseña} = req.body

  if (!email || !contraseña) {  
    return res.status(400).json({error: 'faltan datos'})
  }

  const usuarios = leerUsuarios()
  const usuario = usuarios.find(u => u.email === email && u.contraseña === contraseña)
  if (!usuario) {
    return res.status(401).json({error: 'credenciales invalidas'})
  } 
  res.status(200).json({message: 'inicio de sesion exitoso', usuario})
})

app.listen(3000, () => console.log('Backend en http://localhost:3000'))