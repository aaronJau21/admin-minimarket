import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useDialogCreateStore = defineStore('dialogCreate', () => {
  const prompt = ref<boolean>(false);

  function togglePrompt() {
    prompt.value = !prompt.value;
  }

  return {
    prompt,
    togglePrompt,
  };
});
