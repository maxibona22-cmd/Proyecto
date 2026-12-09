import React from 'react'
import Formulario from '../Componentes/Formulario'
import Boton from '../Componentes/Boton'
import { iniciarSesion } from '../Servicios/serviciosUsuarios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Contextos/AuthContext'

const campos = [
    {name: 'email', label: 'Email'},
    {name: 'contraseña', label: 'Contraseña'}
]

function IniciarSesion() {

    const {login} = useAuth()
    const  navigate  = useNavigate()

    const [valores, setvalores] = React.useState({email: '', contraseña: ''})
    const [mensaje, setMensaje] = React.useState('')

    const handleChange = (e) => {
        setvalores({...valores, [e.target.name] : e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await iniciarSesion(valores)
            login();
            navigate('/principal');
            setvalores({email: '', contraseña: ''})
        } catch (error) {
            setMensaje(error.message)
        }
    }

    return (
        <>
      <Formulario
        titulo="Iniciar Sesión"
        campos={campos}
        valores={valores}
        onChange={handleChange}
        onSubmit={handleSubmit}
      >
        <Boton texto="Iniciar Sesión" tipo="submit" />
        <Boton texto="No tengo una cuenta" tipo="button" onClick={() => navigate('/')}/>
      </Formulario>
      {mensaje && <p style={{ textAlign: 'center' }}>{mensaje}</p>}
    </>

    )
}

export default IniciarSesion