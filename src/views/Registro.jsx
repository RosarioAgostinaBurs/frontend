import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import Alert from '../components/Alert.jsx'

const Registro = () => {
    const navigate = useNavigate(); 
    const endPoint = 'http://localhost:5000/api/users';

    const [error, setError] = useState(false);
    const [msgError, setMsgError] = useState('');

    const [form, setForm] = useState({
        nombre: '',
        email: '',
        constrasena1: '',
        constrasena2: ''
    });

    const onChange = (event) => {
        const {name, value} = event.target;
        setForm(f => ({ ...f, [name]: value }));
        setError(false);
        setMsgError('');
    }

    const validar = () => {
        if (!form.nombre.trim()) return 'El nombre es obligatorio';
        if (!form.email.trim()) return 'El email es obligatorio';

        const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!regex.test(form.email)) return 'El email no es valido';

        if (form.constrasena1.length < 4)
        return 'La contraseña debe tener al menos 4 caracteres';

        if (form.constrasena1 !== form.constrasena2)
        return 'Las contraseñas no coinciden';

        return null;
    }

    const onSubmit = async (event) => {
        event.preventDefault();

        const errorValidacion = validar();
            if (errorValidacion) {
            setMsgError(errorValidacion);
            setError(true);
            return;
        }

        try {
            const options = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nombre: form.nombre,
                    email: form.email,
                    contrasena: form.constrasena1
                })
            }

            const response = await fetch(endPoint, options);

            const isOk = response.status === 201;

            const data = await response.json();

            if (!isOk) {
                throw new Error(data?.mensaje || 'No se pudo realizar el registro');
            }

            console.log('Usuario registrado: ', data);

            setForm({
                nombre: '',
                email: '',
                constrasena1: '',
                constrasena2: ''
            });

            navigate('/login');

        } catch (error) {
            console.error(error);
            setError(true);
            setMsgError('Error al registrar el usuario');
        }
    }

  return (
    <div className='form-container'>

        <h2>Crear cuenta</h2>

        <form onSubmit={onSubmit}>
            <label htmlFor='inputNombre'>Nombre</label>
            <input value={form.nombre} onChange={onChange} name="nombre" id="inputNombre" type="text" />

            <label htmlFor='inputEmail'>Email</label>
            <input value={form.email} onChange={onChange} name="email" id="inputEmail" type="text" />

            <label htmlFor='inputContrasena'>Contraseña</label>
            <input value={form.constrasena1} onChange={onChange} name="constrasena1" id="inputContrasena" type="password" />

            <label htmlFor='inputContrasena2'>Repetir contraseña</label>
            <input value={form.constrasena2} onChange={onChange} name="constrasena2" id="inputContrasena2" type="password" />

            <button type="submit">Crear cuenta</button>
            <Link to='/login'>Si ya tenes una cuenta creada inicia sesión acá</Link>

            {error && <Alert msg={msgError} />}
        </form>
    </div>
  );
}

export default Registro;