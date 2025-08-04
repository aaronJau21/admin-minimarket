<template>
  <div class="q-pa-md">
    <div class="flex justify-end q-mb-md">
      <q-btn label="Nueva Categoria" color="secondary" @click="dialogCreateStore.togglePrompt()" />
    </div>
    <q-table
      title="Categorias"
      :rows="categories"
      :columns="columns"
      row-key="id"
      :loading="loading"
    >
      <template v-slot:body-cell-is_active="props">
        <q-td :props="props" class="text-center">
          <q-toggle
            v-model="props.row.is_active"
            @update:model-value="updateStatus(props.row.id)"
            color="primary"
            :disable="loading"
          />
        </q-td>
      </template>
    </q-table>

    <DialogComponent @category-created="getCategories" />
  </div>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import DialogComponent from 'src/components/category/dialog/DialogComponent.vue';
import type { ICategory } from 'src/interfaces';
import { CategoryService } from 'src/services/category/category.service';
import { useDialogCreateStore } from 'src/stores/category/dialog-create.store';
import { ref, onMounted } from 'vue';

const categories = ref<ICategory[]>([]);
const loading = ref(false);
const dialogCreateStore = useDialogCreateStore();
const $q = useQuasar();

const columns = [
  {
    name: 'id',
    label: 'ID',
    required: true,
    align: 'center' as const,
    field: 'id',
  },
  {
    name: 'name',
    label: 'Nombre',
    align: 'center' as const,
    field: 'name',
    sortable: true,
  },
  {
    name: 'is_active',
    label: 'Estado',
    align: 'center' as const,
    field: 'is_active',
  },
];

// Funciones
async function getCategories() {
  try {
    loading.value = true;
    const result = await CategoryService.list();
    categories.value = result;
  } catch (error) {
    console.error('Error al cargar categorías:', error);
  } finally {
    loading.value = false;
  }
}

async function updateStatus(categoryId: number) {
  await CategoryService.updateStatus(categoryId);
  $q.notify({
    type: 'positive',
    message: 'Estado actualizado correctamente',
    position: 'top',
  });
}

onMounted(async () => {
  await getCategories();
});
</script>

<style scoped></style>
