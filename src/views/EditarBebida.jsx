import {useEffect, useState, useContext} from "react"
import {useNavigate, useParams} from "react-router-dom"
import {AuthContext} from "../context/AuthContext"
import Alert from "../components/Alert"

const EditarBebida = () => {
    const {id} = useParams();
    const endPoint = `http://localhost:5000/api/bebidas/${id}`;
    const {token} = useContext(AuthContext);
    const navigate = useNavigate();

    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    const [nombre, setNombre] = useState('');
    const [marca, setMarca] = useState('');
    const [origen, setOrigen] = useState('');
    const [tipo, setTipo] = useState('');
    const [graduacion, setGraduacion] = useState('');

    useEffect(() => {
        const obtenerBebida = async () => {
            try {
                const option = {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                }

                const resp = await fetch(endPoint, option);
                const json = await resp.json();

                if (!json.data) return;

                const {nombre, marca, origen, tipo, graduacion} = json.data;

                setNombre(nombre);
                setMarca(marca);
                setOrigen(origen);
                setTipo(tipo);
                setGraduacion(graduacion);

            } catch (error) {
                console.error(error);
                setError(true);
                setMsgError("Error al cargar la bebida");
            }
        }

        obtenerBebida();

    }, [id, token]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const option = {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    origen,
                    graduacion,
                })
            }

            const resp = await fetch(endPoint, option);

            if (resp.ok) {
                navigate('/bebidas');
            } else {
                setError(true);
                setMsgError('No se pudo actualizar la bebida');
            }

        } catch (error) {
            console.error(error);
            setError(true);
            setMsgError("Error del servidor");
        }

    }

    return (
        <div className="form-container">
            <h2>Editar bebida <em>{nombre}</em></h2>

            <form onSubmit={handleSubmit}>

                <label>Marca <i>(Campo no editable)</i></label>
                <input type="text" name="marca" value={marca} disabled/>

                <label>Tipo <i>(Campo no editable)</i></label>
                <input type="text" name="tipo" value={tipo} disabled/>

                <label>Origen</label>
                <input type="text" value={origen} onChange={(e) => setOrigen(e.target.value)}/>

                <label>Graduacion</label>
                <input type="number" value={graduacion} onChange={(e) => setGraduacion(e.target.value)}/>

                <button type="submit">Editar</button>

                {error && <Alert msg={msgError}/>}
            </form>
        </div>
    )
}

export default EditarBebida;
