
import { Navigate } from 'react-router-dom';
import { useAuth } from '../Contextos/AuthContext';

function RutaProtegida({ children }) {

    const { autenticado } = useAuth();

    if (!autenticado) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default RutaProtegida;
