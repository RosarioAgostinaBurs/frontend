import {useContext} from 'react'
import {Navigate} from 'react-router-dom'
import {AuthContext} from '../context/AuthContext'

function RutaProtegida ({children}) {
    const {user} = useContext(AuthContext);
    return !user ? <Navigate to='/login' replace /> : children;
}

export default RutaProtegida;
