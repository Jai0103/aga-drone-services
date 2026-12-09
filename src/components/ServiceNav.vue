<script setup lang="ts">
import { useRoute } from "vue-router";
const route = useRoute();
const sections = [
  { label: "Capabilities", hash: "#capabilities" },
  { label: "Deliverables", hash: "#deliverables" },
  { label: "Our process", hash: "#process" },
  { label: "FAQs", hash: "#questions" },
];
</script>
<template>
  <nav class="service-subnav" aria-label="On this page">
    <div class="wrap">
      <span>Explore the service</span
      ><RouterLink
        v-for="item in sections"
        :key="item.hash"
        :class="{ 'is-current': route.hash === item.hash }"
        :aria-current="route.hash === item.hash ? 'location' : undefined"
        :to="{ path: route.path, hash: item.hash }"
        >{{ item.label }}</RouterLink
      >
    </div>
  </nav>
</template>
