import {useState, useEffect, useContext} from 'react'
import {AuthContext} from '../context/AuthContext'
import Alert from '../components/Alert';
import {useNavigate} from "react-router-dom";

const AllUsuarios = () => {
    const [usuarios, setUsuarios] = useState([]);
    const endPoint = "http://localhost:5000/api/users";
    const {token} = useContext(AuthContext);
    const {rol} = useContext(AuthContext);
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
        };

        fetch(endPoint, option)
            .then(resp => resp.json())
            .then(json => {
                const { data } = json;
                if (data) setUsuarios(data);
            })
            .catch(error => {
                console.error(error);
                setError(true);
                setMsgError('Error al cargar los usuarios');
            });

    }, []);

    return (
        <div>
            <h2>Listado de Usuarios</h2>
            {error && <Alert msg={msgError} />}
            <div className="listado">
                {usuarios.map((usuario) => (
                    <div key={usuario._id} className="card-listado">
                        <h3>{usuario.nombre}</h3>
                        <p><strong>Email:</strong> {usuario.email}</p>
                        <p><strong>ID:</strong> {usuario._id}</p>
                        <p><strong>rol:</strong> {usuario.rol}</p>

                        <div className='btns-crud'>
                            <div className="btn-eliminar-listado">
                                <button onClick={() => navigate(`/eliminar/users/${usuario._id}`)}>Eliminar 🗑️</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AllUsuarios;