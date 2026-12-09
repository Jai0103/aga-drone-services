<script setup lang="ts">
import AssetImage from './AssetImage.vue'
import { company } from '../data/company'
defineProps<{ title: string; description: string; image: string; alt: string; label?: string; home?: boolean }>()
</script>
<template>
  <section class="hero" :class="{ 'hero-home': home }">
    <AssetImage class="hero-image" :src="image" :alt="alt" eager />
    <div class="hero-shade"></div>
    <div class="hero-content wrap">
      <p class="eyebrow">{{ label || 'Apollo Global Academy · Drone services' }}</p>
      <h1>{{ title }}</h1>
      <p class="hero-description">{{ description }}</p>
      <div class="button-row"><RouterLink class="button button-white" :to="{ path: home ? '/' : $route.path, hash: home ? '#services' : '#capabilities' }">{{ home ? 'Explore our services' : 'Explore capabilities' }}</RouterLink><a class="button button-outline" :href="company.contact">Discuss your project</a></div>
    </div>
    <div class="hero-bottom wrap"><span>COMMERCIAL DRONE SOLUTIONS · SINGAPORE</span><span>Illustrative imagery · Not an AGA project</span></div>
  </section>
</template>
