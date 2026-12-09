<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { ChevronUp } from "@lucide/vue";
const visible = ref(false);
function update() {
  visible.value = window.scrollY > 700;
}
function top() {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  document.getElementById("main")?.focus({ preventScroll: true });
}
onMounted(() => {
  window.addEventListener("scroll", update, { passive: true });
  update();
});
onBeforeUnmount(() => window.removeEventListener("scroll", update));
</script>
<template>
  <button v-if="visible" class="back-top" aria-label="Back to top" @click="top">
    <ChevronUp :size="22" />
  </button>
</template>
