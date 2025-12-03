import {useState, useContext} from "react";
import {AuthContext} from "../context/AuthContext";
import Alert from "../components/Alert";

const NuevaBebida = () => {
    const {token} = useContext(AuthContext);
    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    const [form, setForm] = useState({
        nombre: '',
        marca: '',
        origen: '',
        tipo: '',
        graduacion: ''
    });

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.nombre || !form.origen || !form.tipo || !form.marca || !form.graduacion) {
            setError(true);
            setMsgError('Todos los campos son obligatorios');
            return;
        }

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(form)
        };

        try {
            const resp = await fetch('http://localhost:5000/api/bebidas', options);
            if (resp.ok) {
                setForm({nombre: '', marca: '', origen: '', tipo: '', graduacion: ''});
                alert('Bebida añadida con éxito 🎊');
            }
        } catch (error) {
            console.error(error);
            setError(true);
            setMsgError('Error del servidor');
        }
    };

    return (
        <div className="form-container">
            <h2>Agregar nueva bebida 🍸</h2>

            <form onSubmit={handleSubmit}>

                <label>Nombre</label>
                <input type="text" name="nombre" value={form.nombre} onChange={handleChange}/>

                <label>Marca</label>
                <input type="text" name="marca" value={form.marca} onChange={handleChange}/>

                <label>Origen</label>
                <input type="text" name="origen" value={form.origen} onChange={handleChange}/>

                <label>Tipo</label>
                <input type="text" name="tipo" value={form.tipo} onChange={handleChange}/>

                <label>Graduación Alcohólica %</label>
                <input type="number" name="graduacion" value={form.graduacion} onChange={handleChange}/>

                <button type="submit">Añadir Bebida</button>

                {error && <Alert msg={msgError}/>}
            </form>
        </div>
    )
}

export default NuevaBebida;
