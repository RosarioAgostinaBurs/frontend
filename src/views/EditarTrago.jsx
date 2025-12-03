import {useEffect, useState, useContext} from "react"
import {useNavigate, useParams} from "react-router-dom"
import {AuthContext} from "../context/AuthContext"
import Alert from "../components/Alert"

const EditarTrago = () => {
    const {id} = useParams();
    const endPoint = `http://localhost:5000/api/tragos/${id}`;
    const {token} = useContext(AuthContext);
    const navigate = useNavigate();

    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    const [nombre, setNombre] = useState('');
    const [sabor, setSabor] = useState('');
    const [preparacion, setPreparacion] = useState('');
    const [ingredientes, setIngredientes] = useState('');

    useEffect(() => {
        const obtenerTrago = async () => {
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

                const {nombre, sabor, preparacion, ingredientes} = json.data;

                setNombre(nombre);
                setSabor(sabor);
                setPreparacion(preparacion);
                setIngredientes(ingredientes.join(', '));

            } catch (error) {
                console.error(error);
                setError(true);
                setMsgError("Error al cargar el trago");
            }
        }

        obtenerTrago();

    }, [id, token]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const ingredientesArray = ingredientes.split(',').map(i => i.trim());

        try {
            const option = {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    sabor,
                    preparacion,
                    ingredientes: ingredientesArray
                })
            }

            const resp = await fetch(endPoint, option);

            if (resp.ok) {
                navigate('/tragos');
            } else {
                setError(true);
                setMsgError('No se pudo actualizar el trago');
            }

        } catch (error) {
            console.error(error);
            setError(true);
            setMsgError("Error del servidor");
        }

    }

    return (
        <div className="form-container">
            <h2>Editar trago <em>{nombre}</em></h2>

            <form onSubmit={handleSubmit}>

                <label>Sabor</label>
                <input type="text" value={sabor} onChange={(e) => setSabor(e.target.value)}/>

                <label>Preparación</label>
                <input type="text" value={preparacion} onChange={(e) => setPreparacion(e.target.value)}/>

                <label>Ingredientes, <i>separarlos por coma</i></label>
                <input type="text" placeholder="Ej: gin, limón, azúcar, hielo" value={ingredientes} onChange={(e) => setIngredientes(e.target.value)}/>

                <button type="submit">Editar</button>

                {error && <Alert msg={msgError}/>}
            </form>
        </div>
    )
}

export default EditarTrago;
