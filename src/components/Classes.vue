<script setup>
// import { useParams } from "vue-router";

const lists = ["SOD", "NIT", "TOR","MCE"];
</script>

<template>
  <h1>All trades</h1>
  <ul>
    <li v-for="trade in lists">
      <router-link :to="`/class/${trade.toLocaleLowerCase()}`"> {{ trade }}</router-link>
    </li>
  </ul>
</template>
