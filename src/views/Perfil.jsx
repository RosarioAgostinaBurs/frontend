import {useContext} from "react";
import {AuthContext} from "../context/AuthContext";

const Perfil = () => {

    const {user} = useContext(AuthContext);

    return (
      <div>
        <h2>Mi perfil</h2>

        <div className="perfil-datos">
          <p><b>Email:</b> {user.email}</p>
          <p><b>Id de usuario:</b> {user.id}</p>
          <p><b>Rol:</b> {user.rol}</p>
        </div>

      </div>
    );
}

export default Perfil;
