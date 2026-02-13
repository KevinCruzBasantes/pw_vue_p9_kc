<template>
  <div class="tabla-container">
    <h1>TABLA VEHICULOS</h1>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>MARCA</th>
          <th>CHASIS</th>
          <th>FECHA FABRICACION</th>
          <th>FECHA MATRICULA</th>
          <th>ACCION</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="vehiculo in vehiculos" :key="vehiculo.id">
          <td>{{ vehiculo.id }}</td>
          <td>{{ vehiculo.marca }}</td>
          <td>{{ vehiculo.chasi }}</td>
          <td>{{ vehiculo.fechaFabricacion }}</td>
          <td>{{ vehiculo.fechaMatricula }}</td>
          <td>
            <button @click="eliminarVehiculo(vehiculo.id)" class="btn-eliminar">Eliminar</button>
          </td>
        </tr>
        
      </tbody>
    </table>
  </div>
</template>

<script>
import { listarVehiculosFacade, eliminarVehiculoFacade } from '../clients/ConcesionarioApi';

export default {
  props: {
    recargar: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      vehiculos: [],
      mensaje: '',
      mensajeTipo: '',
      cargando: false
    }
  },
  watch: {
    recargar(newVal, oldVal) {
      if (newVal !== oldVal && newVal > 0) {
        this.cargarVehiculos();
      }
    }
  },
  mounted() {
    this.cargarVehiculos();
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
    async cargarVehiculos() {
      
        if (!this.verificarLogin()) {
          this.mensaje = 'iniciar sesión primero';
          this.mensajeTipo = 'error';
          this.vehiculos = [];
          return;
        }

        this.cargando = true;
        this.mensaje = '';
        
        const data = await listarVehiculosFacade();
        this.vehiculos = data;
        
        this.cargando = false;
        
      
    },
    async eliminarVehiculo(id) {
      if (!confirm('eliminar este vehículo?')) {
        return;
      }
      
      if (!this.verificarLogin()) {
        this.mensaje = 'iniciar sesión primero';
        this.mensajeTipo = 'error';
        return;
      }
      
      
        await eliminarVehiculoFacade(id);
        
        this.vehiculos = this.vehiculos.filter(v => v.id !== id);
        
        this.mensaje = 'Vehículo eliminado ';
        this.mensajeTipo = 'correcto';
        
        
        
      
    }
  }
}
</script>

<style scoped>
.tabla-container {
  max-width: 1000px;
  margin: 20px auto;
  padding: 20px;
}

table {
  width: 100%;
  margin-top: 20px;
}

th, td {
  border: 1px solid black;
  padding: 12px;
  text-align: left;
}


</style>