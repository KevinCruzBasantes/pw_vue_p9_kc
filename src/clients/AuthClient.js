import axios from "axios";

const URL = `http://localhost:8082/auth/api/v1.0/usuarios/token`

const obtenerToken = async (usuario, password) => {
    const urlCompleta = `${URL}?user=${usuario}&password=${password}`
    return axios.get(urlCompleta);
}

export const obtenerTokenFacade = async (usuario, password) => {
    return await obtenerToken(usuario, password);
}

