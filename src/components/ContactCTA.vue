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
      <p class="eyebrow">The next perspective is yours</p>
      <h2>Let’s see what’s<br />possible.</h2>
      <div class="closing-bottom">
        <p>
          Tell us what you need to see, document or communicate. We’ll help
          define a service around your site and your business.
        </p>
        <a class="button button-white" :href="company.contact"
          >Start a conversation</a
        >
      </div>
      <span class="closing-credit"
        >Illustrative scene · Not an AGA operation</span
      >
    </div>
  </section>
</template>
