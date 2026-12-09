<script setup lang="ts">
import AssetImage from "./AssetImage.vue";
import { company } from "../data/company";
defineProps<{
  title: string;
  description: string;
  image: string;
  alt: string;
  label?: string;
  home?: boolean;
}>();
</script>
<template>
  <section class="opening-scene">
    <AssetImage class="opening-photograph" :src="image" :alt="alt" eager />
    <div class="opening-shade"></div>
    <div class="wrap opening-composition">
      <p class="eyebrow">
        {{ label || "Apollo Global Academy / Commercial drone services" }}
      </p>
      <div class="opening-title">
        <h1>{{ title }}</h1>
        <div class="opening-aside">
          <p>{{ description }}</p>
          <a :href="company.contact" class="button button-white"
            >Discuss your project</a
          >
        </div>
      </div>
      <div class="opening-bottom">
        <RouterLink
          :to="{ path: '/', hash: '#services' }"
          class="opening-scroll"
          >Explore the perspective<span aria-hidden="true"></span></RouterLink
        ><span>AI-generated illustration<br />Not an AGA operation</span>
      </div>
    </div>
  </section>
</template>
