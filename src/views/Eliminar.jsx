import {useParams, useNavigate} from "react-router-dom";
import {AuthContext} from "../context/AuthContext";
import {useContext, useEffect, useState} from "react";

const Eliminar = () => {
    const { tipo, id } = useParams(); 
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);

    const [item, setItem] = useState(null);

    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/${tipo}/${id}`, {
                headers: { 
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
                });

                const data = await res.json();
                setItem(data.data);
            } catch (error) {
                console.log(error);
                setError(true);
                setMsgError(`Error al cargar ${tipo}`);
            }
        }

        getData();
    }, []);

    const handleDelete = async () => {
        try {
            await fetch(`http://localhost:5000/api/${tipo}/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });

            navigate(`/${tipo}`);
        } catch (error) {
            setError(true);
            setMsgError('Error al eliminar');
        }
    };

    return (
        <div>
            <h2>Eliminar {tipo.slice(0, -1)} <em>{item?.nombre}</em></h2>
            <p>¿Estás segura/o que querés eliminar?</p>
            <div className="elim-can">
                <div className="btn-eliminar">
                    <button onClick={handleDelete}>Sí, eliminar 🗑️</button>
                </div>
                <button onClick={() => navigate(`/${tipo}`)}>Cancelar ↩️</button>
            </div>
        </div>
    )
}

export default Eliminar;