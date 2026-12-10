<script setup lang="ts">
import AssetImage from "./AssetImage.vue";
import { company } from "../data/company";
</script>
<template>
  <section class="closing-scene">
    <AssetImage
      src="images/home/drone-hero.webp"
      alt="AI-generated Singapore skyline and drone illustration"
    />
    <div class="closing-shade"></div>
    <div class="wrap closing-content">
      <p class="eyebrow">Plan your next assignment</p>
      <h2>Discuss Your<br />Project.</h2>
      <div class="closing-bottom">
        <p>
          Share the project location, required service, intended application,
          preferred schedule, monitoring frequency and deliverables. Our team
          will discuss the scope and operational requirements.
        </p>
        <a class="button button-white" :href="company.contact"
          >Discuss Your Project</a
        >
      </div>
      <span class="closing-credit"
        >Illustrative scene · Not an AGA operation</span
      >
    </div>
  </section>
</template>
