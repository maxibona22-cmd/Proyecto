import Registrarse from './Paginas/Registrarse'
import IniciarSesion from './Paginas/IniciarSesion'
import Principal from './Paginas/Principal'
import { BrowserRouter as BrowserRouter, Routes, Route  } from 'react-router-dom'
import { AuthProvider } from './Contextos/AuthContext'
import RutaProtegida from './Componentes/RutaProtegida'

function App() {
  
    return (
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Registrarse />} />
              <Route path="/iniciar-sesion" element={<IniciarSesion/>}/>
                <Route path="/principal" element= {
                  <RutaProtegida>
                    <Principal /> 
                  </RutaProtegida>
                }
                />  
            </Routes>
          </BrowserRouter>
        </AuthProvider>
    )
}

export default App
