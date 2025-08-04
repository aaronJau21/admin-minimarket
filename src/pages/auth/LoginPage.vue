<template>
  <div
    class="flex justify-center items-center h-screen bg-[url('/Imagenes/fondo_login.jpg')] bg-cover"
  >
    <q-form
      class="w-96 bg-white/70 p-5 rounded-xl shadow-xl/30"
      @submit.prevent="handleLogin()"
      autocomplete="off"
    >
      <q-input
        outlined
        v-model="username"
        label="Nombre de usuario"
        lazy-rules
        :rules="[(val) => (val && val.length > 0) || '']"
        autocomplete="off"
      />
      <q-input
        outlined
        v-model="password"
        label="Password"
        type="password"
        class="my-3"
        lazy-rules
        :rules="[(val) => (val && val.length > 0) || '']"
        autocomplete="off"
      />
      <q-btn label="Login" color="primary" type="submit" />
    </q-form>
  </div>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { LoginService } from 'src/services/auth/login.service';
import { useLocalStore } from 'src/stores/local-store';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const username = ref('');
const password = ref('');
const $q = useQuasar();
const useLocalStorage = useLocalStore();
const router = useRouter();

async function handleLogin() {
  try {
    const result = await LoginService.login(username.value, password.value);
    useLocalStorage.saveLocal(result.token, result.user);

    await router.push('/');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error.response.data.error);
    $q.notify({
      type: 'negative',
      message: error.response.data.error || 'Error al iniciar sesión',
      position: 'top',
      timeout: 3000,
    });
  }
}
</script>

<style scoped></style>
