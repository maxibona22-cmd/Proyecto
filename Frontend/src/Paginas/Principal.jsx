import React from 'react';
import Buscador from '../Componentes/Buscador';
import Boton from '../Componentes/Boton';
import Lista from '../Componentes/Lista';
import { buscarProductos } from '../Servicios/ServiciosProductos';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Contextos/AuthContext';

function Principal() {
    const [busqueda, setBusqueda] = React.useState('');
    const [resultados, setResultados] = React.useState([]);
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleChange = (e) => {
        setBusqueda(e.target.value);
    }

    const handleSubmit = async (e) => {
       e.preventDefault()
       try {
       const respuesta = await buscarProductos(busqueda)
       setResultados(respuesta)  
    }  catch (error) {
      console.error('Error al buscar productos:', error)
    }
    }
 
    return(
        <>
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px' }}><Boton texto="Cerrar sesión" tipo="button" onClick={() => { navigate('/iniciar-sesion'); logout(); }} /> </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
              <div style={{ borderRadius: '10px', textAlign: 'center', marginBottom: '20px', backgroundColor: '#6f2e77', padding: '20px', width: 'fit-content' }}><h1 style={{ color: '#46ca3a' }}>RapiFarm</h1></div>
              <div><Buscador 
                 valor={busqueda}
                 onChange={handleChange}
                 onSubmit={handleSubmit}
              >
                 <Boton texto="Buscar" tipo="submit"/>
              </Buscador>    
              </div>
              <div><Lista productos={resultados} /></div>
        </div>
        </>
    )
}

export default Principal;