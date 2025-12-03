import {useContext} from "react";
import {NavLink, useNavigate} from "react-router-dom"
import {AuthContext} from "../context/AuthContext"

const Nav = () => {
  const navigate = useNavigate();
  const {user, logout} = useContext(AuthContext);
  
  const handlerLogout = ( ) => {
    const salir = confirm('¿Seguro que desea salir?');
    if( salir) {
      logout();
      navigate('/login');
    }
  }

  return (
    <nav>
        <h1>API TRAGOS</h1>
        <ul className="menu">
          {
            user ? (
              <>
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to='/bebidas'>Bebidas</NavLink></li>
                <li><NavLink to='/tragos'>Tragos</NavLink></li>
                {user?.rol === "admin" && (
                  <li><NavLink to='/users'>Usuarios</NavLink></li>
                )}
              </>
            ) : (
              <>
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to="/registro">Registro</NavLink></li>
                <li><NavLink to="/login">Ingresar</NavLink></li>
              </>
            )
          }
        </ul>
        <div className="usuario-info">
            {
               user ? (
                <>
                    <NavLink to="/perfil"><p>{user?.email.split('@')[0]}</p></NavLink>
                    <button onClick={handlerLogout}><i className="fa-solid fa-right-from-bracket"></i>Cerrar Sesión</button>
                </>
               ) : (
                <></>
               )
            }
        </div>
    </nav>
  )
}

export default Nav