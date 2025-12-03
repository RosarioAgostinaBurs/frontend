import {useState, useContext} from "react";
import {Link, useNavigate} from 'react-router-dom'
import {AuthContext} from "../context/AuthContext";
import Alert from '../components/Alert.jsx'

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:5000/api/users/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, contrasena }),
        });

        const data = await res.json();

        if (!res.ok) {
            setMsgError('Error de credenciales');
            setError(true);
            return;
        }

        const token = data.data.jwt;

        login(token);
        navigate('/');
    };

    return (
        <div className="form-container">
            <h2>Ingresar</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor='inputEmail'>Email</label>
                <input type="email" onChange={(e) => setEmail(e.target.value)} name="email"/>

                <label htmlFor='inputContrasena'>Contrsena</label>
                <input type="password" onChange={(e) => setContrasena(e.target.value)} name="contrasena"/>

                <button type="submit">Ingresar</button>
                <Link to='/registro'>Si aún no te registraste, hacelo acá</Link>

                {error && <Alert msg={msgError} />}
            </form>
        </div>
    )
}

export default Login;