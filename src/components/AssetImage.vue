<script setup lang="ts">
import { ref, watch } from "vue";
import { asset } from "../data/company";
const props = withDefaults(
  defineProps<{ src: string; alt: string; eager?: boolean }>(),
  { eager: false },
);
const failed = ref(false);
const responsiveStock = () =>
  /images\/aerial\/(urban-landscape|infrastructure|residential-architecture)\.webp$/.test(
    props.src,
  );
const projectPhoto = () =>
  /images\/construction\/project\/(progress-[0-9-]+|aga-field-operation|drone-launch-area)\.webp$/.test(
    props.src,
  );
const sourceSet = () =>
  projectPhoto()
    ? `${asset(props.src.replace(".webp", "-480.webp"))} 480w, ${asset(props.src.replace(".webp", "-960.webp"))} 960w, ${asset(props.src)} ${props.src.includes("aga-field") ? 1800 : props.src.includes("launch-area") ? 1448 : 1920}w`
    : responsiveStock()
      ? `${asset(props.src.replace(".webp", "-480.webp"))} 480w, ${asset(props.src.replace(".webp", "-960.webp"))} 960w, ${asset(props.src)} ${props.src.includes("residential") ? 1349 : 1800}w`
      : undefined;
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
      :srcset="sourceSet()"
      :sizes="
        responsiveStock() || projectPhoto()
          ? '(max-width: 767px) calc(100vw - 40px), (max-width: 1100px) 45vw, 50vw'
          : undefined
      "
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
