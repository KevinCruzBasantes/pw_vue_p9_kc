<template>
    <div class="formulario-container">
        <h1>GUARDAR VEHICULO</h1>
        <form @submit.prevent="guardarVehiculo">
            <p>MARCA</p>
            <input type="text" v-model="vehiculo.marca" required placeholder="Ingresa la marca">
            <p>CHASIS</p>
            <input type="text" v-model="vehiculo.chasi" required placeholder="Ingresa el chasis">
            <p>FECHA FABRICACION</p>
            <input type="date" v-model="vehiculo.fechaFabricacion" required>
            <p>FECHA MATRICULA</p>
            <input type="date" v-model="vehiculo.fechaMatricula" required>
            <br><br>
            <button type="submit">Guardar Vehículo</button>
        </form>
        <div v-if="mensaje" :class="['mensaje', mensajeTipo]">
            {{ mensaje }}
        </div>
    </div>
</template>

<script>
import { guardarVehiculoFacade } from '../clients/ConcesionarioApi';

export default {
    data() {
        return {
            vehiculo: {
                marca: '',
                chasi: '',
                fechaFabricacion: '',
                fechaMatricula: ''
            },
            mensaje: '',
            mensajeTipo: ''
        }
    },
    methods: {
        verificarLogin() {
            const token = localStorage.getItem('token');
            const usuario = localStorage.getItem('usuario');

            if (!token || !usuario) {
                return false;
            }
            return true;
        },
        async guardarVehiculo() {

            if (!this.verificarLogin()) {
                this.mensaje = 'iniciar sesión primero ';
                this.mensajeTipo = 'error';
                return;
            }

            await guardarVehiculoFacade(this.vehiculo);

            this.mensaje = 'Vehículo guardado ';
            this.mensajeTipo = 'correcto';

            this.$emit('vehiculo-guardado');

            this.vehiculo = {
                marca: '',
                chasi: '',
                fechaFabricacion: '',
                fechaMatricula: ''
            };




        }
    },
    emits: ['vehiculo-guardado']
}
</script>

<style scoped>
.formulario-container {
    max-width: 500px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid black;
    border-radius: 8px;
}
</style>