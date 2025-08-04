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
    />

    <DialogComponent @category-created="getCategories" />
  </div>
</template>

<script setup lang="ts">
import DialogComponent from 'src/components/category/dialog/DialogComponent.vue';
import type { ICategory } from 'src/interfaces';
import { CategoryService } from 'src/services/category/category.service';
import { useDialogCreateStore } from 'src/stores/category/dialog-create.store';
import { ref, onMounted } from 'vue';

const categories = ref<ICategory[]>([]);
const loading = ref(false);
const dialogCreateStore = useDialogCreateStore();

const columns = [
  {
    name: 'id',
    label: 'ID',
    required: true,
    align: 'left' as const,
    field: 'id',
  },
  {
    name: 'name',
    label: 'Nombre',
    align: 'left' as const,
    field: 'name',
    sortable: true,
  },
  {
    name: 'is_active',
    label: 'Estado',
    align: 'left' as const,
    field: 'is_active',
  },
  {
    name: 'actions',
    label: 'Acciones',
    align: 'center' as const,
    field: 'actions',
    sortable: false,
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

onMounted(async () => {
  await getCategories();
});
</script>

<style scoped></style>
