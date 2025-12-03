import {useState, useEffect, useContext} from 'react'
import {AuthContext} from '../context/AuthContext'
import {Link} from "react-router-dom";
import Alert from '../components/Alert';
import {useNavigate} from "react-router-dom";

const Bebidas = () => {
    const [bebidas, setBebidas] = useState([]);
    const endPoint = "http://localhost:5000/api/bebidas";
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
                if (data) setBebidas(data);
            })
            .catch(error => {
                console.error(error);
                setError(true);
                setMsgError('Error al cargar los tragos');
            });

    }, []);

    return (
        <div>
            <h2>Listado de Bebidas 🍾</h2>
            {user && (<Link to="/bebidas-nueva" className='aniadir'>Añadir nueva bebida</Link>)}
            {error && <Alert msg={msgError} />}
            <div className="listado">
                {bebidas.map((bebida) => (
                    <div key={bebida._id} className="card-listado">
                        <h3>{bebida.nombre}</h3>
                        <p><strong>Marca:</strong> {bebida.marca}</p>
                        <p><strong>Origen:</strong> {bebida.origen}</p>
                        <p><strong>Tipo:</strong> {bebida.tipo}</p>
                        <p><strong>Graduación alcoholica:</strong> {bebida.graduacion}%</p>

                        {user?.rol === "admin" && (
                            <div className='btns-crud'>
                                <div className="btn-eliminar-listado">
                                    <button onClick={() => navigate(`/eliminar/bebidas/${bebida._id}`)}>Eliminar 🗑️</button>
                                </div>
                                <div className="btn-editar-listado">
                                    <button onClick={() => navigate(`/editar/bebidas/${bebida._id}`)}>Editar ✏️</button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Bebidas;