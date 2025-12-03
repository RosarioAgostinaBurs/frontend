import {useState, useContext} from "react";
import {AuthContext} from "../context/AuthContext";
import Alert from "../components/Alert";

const NuevoTrago = () => {
    const {token} = useContext(AuthContext);
    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    const [form, setForm] = useState({
        nombre: '',
        sabor: '',
        preparacion: '',
        ingredientes: ''
    });

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.nombre || !form.sabor || !form.preparacion || !form.ingredientes) {
            setError(true);
            setMsgError('Todos los campos son obligatorios');
            return;
        }

        const ingredientesArray = form.ingredientes.split(',').map(ing => ing.trim());

        const dataSend = {
            nombre: form.nombre,
            sabor: form.sabor,
            preparacion: form.preparacion,
            ingredientes: ingredientesArray
        };

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(dataSend)
        };

        try {
            const resp = await fetch('http://localhost:5000/api/tragos', options);
            if (resp.ok) {
                setForm({
                    nombre: '',
                    sabor: '',
                    preparacion: '',
                    ingredientes: ''
                });

                alert('Trago añadido con éxito 🎊');
            }
        } catch (error) {
            console.error(error);
            setError(true);
            setMsgError('Error del servidor');
        }
    };

    return (
        <div className="form-container">
            <h2>Agregar nuevo trago 🍸</h2>

            <form onSubmit={handleSubmit}>

                <label>Nombre</label>
                <input type="text" name="nombre" value={form.nombre} onChange={handleChange}/>

                <label>Sabor</label>
                <input type="text" name="sabor" value={form.sabor} onChange={handleChange}/>

                <label>Preparación</label>
                <input type="text" name="preparacion" value={form.preparacion} onChange={handleChange}/>

                <label>Ingredientes (separados por coma)</label>
                <input type="text" name="ingredientes" placeholder="Ej: gin, limón, azúcar, hielo" value={form.ingredientes} onChange={handleChange}/>

                <button type="submit">Añadir Trago</button>

                {error && <Alert msg={msgError}/>}
            </form>
        </div>
    )
}

export default NuevoTrago;
