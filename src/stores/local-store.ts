import { defineStore } from 'pinia';
import type { IUser } from 'src/interfaces';
import { ref } from 'vue';

export const useLocalStore = defineStore('local', () => {
  const token = ref<string>(localStorage.getItem('token') || '');
  const user = ref<IUser>(JSON.parse(localStorage.getItem('user') || '{}') as IUser);

  function saveLocal(tokenD: string, userd: IUser) {
    localStorage.setItem('token', tokenD);
    localStorage.setItem('user', JSON.stringify(userd));
    token.value = tokenD;
    user.value = userd;
  }

  return {
    token,
    user,
    saveLocal,
  };
});
