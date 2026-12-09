<script setup lang="ts">
import { Focus, Camera, Layers3, ScanEye } from "@lucide/vue";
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
  <section class="hero" :class="{ 'hero-home': home }">
    <div v-if="home" class="hero-orbit" aria-hidden="true"></div>
    <div class="wrap hero-layout">
      <div class="hero-content">
        <p class="eyebrow">
          <span class="eyebrow-rule"></span
          >{{ label || "Commercial drone services" }}
        </p>
        <h1>{{ title }}</h1>
        <p class="hero-description">{{ description }}</p>
        <div class="button-row">
          <RouterLink
            class="button button-white"
            :to="{
              path: home ? '/' : $route.path,
              hash: home ? '#services' : '#capabilities',
            }"
            >{{
              home ? "Discover our capabilities" : "Explore capabilities"
            }}</RouterLink
          ><a class="button button-outline" :href="company.contact"
            >Let’s talk</a
          >
        </div>
        <div v-if="home" class="hero-trust">
          <Focus :size="20" :stroke-width="1.4" /><span
            >Purposeful capture. Practical insight.</span
          >
        </div>
        <RouterLink v-else to="/" class="hero-return"
          >All drone services</RouterLink
        >
      </div>
      <div class="hero-visual">
        <AssetImage :src="image" :alt="alt" eager />
        <div class="hero-visual-shade"></div>
        <div class="viewfinder" aria-hidden="true">
          <i></i><i></i><i></i><i></i>
        </div>
        <div class="visual-caption">
          <span>{{
            home ? "A DIFFERENT POINT OF VIEW" : "PERSPECTIVE IN PRACTICE"
          }}</span
          ><span>AI-generated illustration</span>
        </div>
      </div>
    </div>
    <div v-if="home" class="hero-service-bar wrap">
      <div>
        <Camera :size="20" /><span>Aerial imagery</span
        ><small>Tell a more complete story</small>
      </div>
      <div>
        <Layers3 :size="20" /><span>Construction progress</span
        ><small>Keep every stage in view</small>
      </div>
      <div>
        <ScanEye :size="20" /><span>Pest monitoring support</span
        ><small>Inform the next inspection</small>
      </div>
    </div>
    <div v-else class="service-hero-caption wrap">
      <span>COMMERCIAL DRONE SOLUTIONS · SINGAPORE</span
      ><span>Illustrative imagery · Not an AGA operation</span>
    </div>
  </section>
</template>
