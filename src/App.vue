<script setup lang="ts">
import { watch, nextTick } from "vue";
import { useRoute } from "vue-router";
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
import BackToTop from "./components/BackToTop.vue";
const route = useRoute();
watch(
  () => route.path,
  async () => {
    await nextTick();
    document.getElementById("main")?.focus({ preventScroll: true });
  },
);
</script>
<template>
  <Navbar />
  <main id="main" tabindex="-1">
    <RouterView v-slot="{ Component }"
      ><Transition name="page" mode="out-in"
        ><div :key="route.path"><component :is="Component" /></div></Transition
    ></RouterView>
  </main>
  <Footer /><BackToTop />
</template>
