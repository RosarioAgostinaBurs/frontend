import {Link} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from "../context/AuthContext"

const Home = () => {

    const {user} = useContext(AuthContext);

    return (
        <div className="home-container">

            <div className="bienvenida">
                <h2>Bienvenido a la API de Bebidas y Tragos 🍹</h2>
                <p>
                Acá podés crear, mirar, actualizar o eliminar información de tu lista 
                de tragos y tus bebidas favoritas, como también usuarios. Perfecta para 
                proyectos de práctica, apps de coctelería o cualquier sistema donde quieras 
                organizar tus recetas y catálogos de bebidas… ¡y de paso lucirte como un bartender! 🎉
                </p>
            </div>

            <div className="home-cards">
                <div className="card">
                    <h3>Listado de Tragos</h3>
                    <p>Administrá tus tragos favoritos como quieras.</p>
                    <Link to="/tragos" className="btn-card">Ver Tragos</Link>
                </div>

                <div className="card">
                    <h3>Listado de Bebidas</h3>
                    <p>Administrá tus bebidas favoritas como quieras.</p>
                    <Link to="/bebidas" className="btn-card">Ver Bebidas</Link>
                </div>
            </div>

            {user?.rol === "admin" && (
                <div className="home-cards">
                    <div className="card">
                        <h3>Listado de Usuarios</h3>
                        <p>Administrá los usuarios del sitio.</p>
                        <Link to="/users" className="btn-card">Ver Usuarios</Link>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Home;