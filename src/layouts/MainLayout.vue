<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-cyan-8">
      <q-toolbar>
        <q-toolbar-title>Header</q-toolbar-title>
        <q-btn flat @click="drawer = !drawer" round dense icon="menu" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above :width="200" :breakpoint="400">
      <q-scroll-area
        style="height: calc(100% - 150px); margin-top: 150px; border-right: 1px solid #ddd"
      >
        <q-list padding>
          <q-item
            v-for="route in routes"
            :key="route.title"
            clickable
            v-ripple
            :active="$route.path === route.to"
            active-class="text-cyan-8 bg-cyan-1"
            @click="$router.push(route.to)"
          >
            <q-item-section avatar>
              <q-icon :name="route.icon" />
            </q-item-section>

            <q-item-section>
              {{ route.title }}
            </q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>

      <q-img class="absolute-top" src="/Imagenes/side.jpg" style="height: 150px">
        <div class="absolute-bottom">
          <q-avatar size="56px" class="q-mb-sm">
            <img src="https://cdn.quasar.dev/img/boy-avatar.png" />
          </q-avatar>
          <div class="text-weight-bold">Aaron Jauregui Sifuentes</div>
          <div>@aaron</div>
        </div>
      </q-img>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const drawer = ref(false);

const routes = ref([
  {
    to: '/',
    title: 'Inicio',
    icon: 'home',
  },
  {
    to: '/category',
    title: 'Categorías',
    icon: 'view_comfy_alt',
  },
]);
</script>
