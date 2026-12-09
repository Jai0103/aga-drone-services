<script setup lang="ts">
import { ref, watch } from "vue";
import { asset } from "../data/company";
const props = withDefaults(
  defineProps<{ src: string; alt: string; eager?: boolean }>(),
  { eager: false },
);
const failed = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = false;
  },
);
</script>
<template>
  <div class="asset-image">
    <img
      v-if="!failed"
      :src="asset(src)"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : 'auto'"
      decoding="async"
      @error="failed = true"
    />
    <div
      v-else
      class="image-fallback"
      role="img"
      :aria-label="alt + ' — image awaiting upload'"
    >
      <span>APOLLO GLOBAL ACADEMY</span>
      <p>Perspective starts here.</p>
      <small>Illustrative image awaiting upload</small>
    </div>
  </div>
</template>
