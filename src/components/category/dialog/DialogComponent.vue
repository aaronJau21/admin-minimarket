<template>
  <q-dialog v-model="dialogCreateStore.prompt" persistent>
    <q-card style="min-width: 350px">
      <q-card-section>
        <div class="text-h6">Nombre de la Categoria</div>
      </q-card-section>

      <q-form @submit.prevent="createCategory">
        <q-card-section class="q-pt-none">
          <q-input dense v-model="name" autofocus :loading="loading" :disable="loading" />
        </q-card-section>

        <q-card-actions align="right" class="text-primary">
          <q-btn flat label="Cancel" @click="handleCancel" :disable="loading" />
          <q-btn flat label="Agregar" type="submit" :loading="loading" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { CategoryService } from 'src/services/category/category.service';
import { useDialogCreateStore } from 'src/stores/category/dialog-create.store';
import { ref } from 'vue';
import { Notify } from 'quasar';

const dialogCreateStore = useDialogCreateStore();

const name = ref('');
const loading = ref(false);

// Definir emit para comunicarse con el componente padre
const emit = defineEmits<{
  categoryCreated: [];
}>();

async function createCategory() {
  if (!name.value.trim()) {
    Notify.create({
      type: 'negative',
      message: 'Por favor ingresa un nombre para la categoría',
    });
    return;
  }

  try {
    loading.value = true;
    await CategoryService.create(name.value);

    Notify.create({
      type: 'positive',
      message: 'Categoría creada exitosamente',
    });

    // Emitir evento para que el padre actualice la tabla
    emit('categoryCreated');

    // Cerrar el diálogo y limpiar el formulario
    dialogCreateStore.togglePrompt();
    name.value = '';
  } catch (error) {
    console.error('Error al crear categoría:', error);
    Notify.create({
      type: 'negative',
      message: 'Error al crear la categoría',
    });
  } finally {
    loading.value = false;
  }
}

function handleCancel() {
  dialogCreateStore.togglePrompt();
  name.value = '';
}
</script>

<style scoped></style>
