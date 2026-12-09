<script setup lang="ts">
import { Film } from "@lucide/vue";
import AssetImage from "./AssetImage.vue";
</script>
<template>
  <div class="video-showcase">
    <AssetImage
      src="images/aerial/architecture.webp"
      alt="Illustrative architectural video poster"
    />
    <div class="video-poster-copy">
      <Film :size="36" aria-hidden="true" />
      <h3>A story in motion.</h3>
      <p>Showreel placeholder</p>
      <small>Approved AGA video footage will be added here.</small>
    </div>
  </div>
  <p class="caption">
    Static poster preview. No video is available in this prototype.
  </p>
</template>
