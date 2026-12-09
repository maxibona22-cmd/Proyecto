import { useState } from 'react'
import Formulario from '../Componentes/Formulario'
import Boton from '../Componentes/Boton'
import { registrarUsuario } from '../Servicios/serviciosUsuarios'
import { useAuth } from '../Contextos/AuthContext'
import {useNavigate} from 'react-router-dom'

const campos = [
  { name: 'nombre', label: 'Nombre' },
  { name: 'apellido', label: 'Apellido' },
  { name: 'email', label: 'Email' },
  { name: 'contraseña', label: 'Contraseña' }
]

function Registrarse() {
  const { login } = useAuth()
  const  navigate  = useNavigate()
  const [valores, setValores] = useState({ nombre: '', apellido: '', email: '', contraseña: '' })
  const [mensaje, setMensaje] = useState('')

  const handleChange = (e) => {
    setValores({ ...valores, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault() 
    try {
      await registrarUsuario(valores)
      login();
      navigate('/principal');
      setValores({ nombre: '', apellido: '', email: '', contraseña: '' })
    } catch (error) {
      setMensaje(error.message)
    }
  }

  return (
    <>
      <Formulario
        titulo="Registrarse"
        campos={campos}
        valores={valores}
        onChange={handleChange}
        onSubmit={handleSubmit}
      >
        <Boton texto="Registrarse" tipo="submit" />
        <Boton texto="Ya tengo una cuenta" tipo="button" onClick={() => navigate('/iniciar-sesion')}/>
      </Formulario>
      {mensaje && <p style={{ textAlign: 'center' }}>{mensaje}</p>}
    </>
  )
}
export default Registrarse