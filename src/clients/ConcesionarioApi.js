import axios from "axios"

const URL = "http://localhost:8081/concesionario/api/v1.0"

const guardarVehiculo = async (vehiculo) => {
    const token = localStorage.getItem("token");
    const data = await axios.post(`${URL}/vehiculos`, vehiculo, {
        headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.data);
    return data;
}

const listarVehiculos = async () => {
    const token = localStorage.getItem("token");
    const data = await axios.get(`${URL}/vehiculos`, {
        headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.data);
    return data;
}

const eliminarVehiculo = async (id) => {
    const token = localStorage.getItem("token");
    const data = await axios.delete(`${URL}/vehiculos/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.data);
    return data;
}

export const guardarVehiculoFacade = async (vehiculo) => {
    return await guardarVehiculo(vehiculo);
}

export const listarVehiculosFacade = async () => {
    return await listarVehiculos();
}

export const eliminarVehiculoFacade = async (id) => {
    return await eliminarVehiculo(id);
}