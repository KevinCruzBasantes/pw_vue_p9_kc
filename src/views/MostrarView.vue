<template>
  <div>
    <FormularioComponent @vehiculo-guardado="vehiculoGuardado"/>
  </div>
  <div>
    <TablaComponent :recargar="recargarTabla"/>
  </div>
</template>

<script>
import FormularioComponent from "../components/FormularioComponent.vue"
import TablaComponent from "../components/TablaComponent.vue"
export default {
    components:{
        FormularioComponent,
        TablaComponent
    },
    data() {
        return {
            recargarTabla: 0
        }
    },
    methods: {
        vehiculoGuardado() {
            this.recargarTabla++;
        }
    }
}
</script>

<style>

</style>