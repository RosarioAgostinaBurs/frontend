import {useState, useEffect, useContext} from 'react'
import {AuthContext} from '../context/AuthContext'
import {Link} from "react-router-dom";
import Alert from '../components/Alert';
import {useNavigate} from "react-router-dom";

const Tragos = () => {
    const [tragos, setTragos] = useState([]);
    const endPoint = "http://localhost:5000/api/tragos";
    const {token, user} = useContext(AuthContext);
    const navigate = useNavigate();

    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    useEffect(() => {
        const option = {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        }

        fetch(endPoint, option).then(resp => resp.json()).then(json => {
                const {data} = json;
                if (data) setTragos(data);
            })
            .catch(error => {
                console.error(error);
                setError(true);
                setMsgError('Error al cargar los tragos');
            });

    }, []);

    return (
        <div>
            <h2>Listado de Tragos 🍸</h2>
            {user && (<Link to="/tragos-nuevo" className='aniadir'>Añadir nuevo trago</Link>)}
            {error && <Alert msg={msgError} />}
            <div className="listado">
                {tragos.map((trago) => (
                    <div key={trago._id} className="card-listado">
                        <h3>{trago.nombre}</h3>
                        <p><strong>Sabor:</strong> {trago.sabor}</p>
                        <p><strong>Preparación:</strong> {trago.preparacion}</p>
                        <p><strong>Ingredientes:</strong> {trago.ingredientes.join(" - ")}</p>

                        {user?.rol === "admin" && (
                            <div className='btns-crud'>
                                <div className="btn-eliminar-listado">
                                    <button onClick={() => navigate(`/eliminar/tragos/${trago._id}`)}>Eliminar 🗑️</button>
                                </div>
                                <div className="btn-editar-listado">
                                    <button onClick={() => navigate(`/editar/tragos/${trago._id}`)}>Editar ✏️</button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Tragos;