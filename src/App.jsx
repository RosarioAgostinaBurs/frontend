import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import MainLayout from './components/MainLayout.jsx'
import Registro from './views/Registro.jsx'
import Login from './views/Login.jsx'
import Home from './views/Home.jsx'
import Bebidas from './views/Bebidas.jsx'
import Tragos from './views/Tragos.jsx';
import NuevaBebida from './views/NuevaBebida.jsx';
import NuevoTrago from './views/NuevoTrago.jsx';
import Eliminar from './views/Eliminar.jsx';
import EditarTrago from './views/EditarTrago.jsx'
import EditarBebida from './views/EditarBebida.jsx';
import Perfil from './views/Perfil.jsx';
import RutaProtegida from './auth/RutaProtegida.jsx';
import AllUsuarios from './views/AllUsuarios.jsx'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout/>}>
            <Route path='/' element={<Home/>}/>
            <Route path='/bebidas' element={<Bebidas/>}/>
            <Route path='/bebidas-nueva' element={<RutaProtegida><NuevaBebida/></RutaProtegida>}/>
            <Route path='/tragos-nuevo' element={<RutaProtegida><NuevoTrago/></RutaProtegida>}/>
            <Route path='/tragos' element={<Tragos/>}/>
            <Route path='/eliminar/:tipo/:id' element={<RutaProtegida><Eliminar/></RutaProtegida>}/>
            <Route path='/editar/tragos/:id' element={<RutaProtegida><EditarTrago/></RutaProtegida>}/>
            <Route path='/editar/bebidas/:id' element={<RutaProtegida><EditarBebida/></RutaProtegida>}/>
            <Route path='/registro' element={<Registro/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/perfil' element={<RutaProtegida><Perfil/></RutaProtegida>}/>
            <Route path='/users' element={<RutaProtegida><AllUsuarios/></RutaProtegida>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
