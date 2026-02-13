<template>
    <div class="containerToken">
        <h1>TOKEN</h1>
        <form @submit.prevent="generar">
            <p>USUARIO</p>
            <input type="text" v-model="usuario" required>
            <p>PASSWORD</p>
            <input type="password" v-model="password" required>
            <br>
            <button type="submit">GENERAR</button>
        </form>
        <div v-if="token" class="mensaje">
            <p>ROL</p>
            <p>{{ rol }}</p>
            <p>TOKEN</p>
            <p>{{ token }}</p>
        </div>
        <div v-if="error" class="error">
            {{ error }}
        </div>
    </div>
</template>

<script>
import { obtenerTokenFacade } from '../clients/AuthClient';

export default {
    data() {
        return {
            usuario: '',
            password: '',
            rol: '',
            token: '',
            error: ''
        }
    },
    methods: {
        async generar() {
            this.error = '';
            this.rol = '';
            this.token = '';


            const token = await obtenerTokenFacade(this.usuario, this.password);
            const data = token.data;

            this.rol = data.rol || '';
            this.token = data.token || '';

            localStorage.setItem('token', this.token);
            localStorage.setItem('rol', this.rol);
            localStorage.setItem('usuario', this.usuario);

        }
    }
}
</script>
