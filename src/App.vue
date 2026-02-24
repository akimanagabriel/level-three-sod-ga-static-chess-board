<template>
  <nav>
  <router-link to="/home">home</router-link>
  <router-link to="/gameboard">Gameboard</router-link>
  </nav>
  <RouterView />
</template>


<script setup>
import { RouterView } from 'vue-router';
</script>