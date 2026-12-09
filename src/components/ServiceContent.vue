<script setup lang="ts">
import type { Service } from '../data/services'
defineProps<{ service: Service }>()
</script>
<template>
  <section id="capabilities" class="section"><div class="wrap"><div class="intro-grid" data-reveal><p class="eyebrow">A clearer view of your business</p><h2>{{ service.intro }}</h2></div><div class="capability-grid"><article v-for="item in service.applications" :key="item.title" data-reveal><h3>{{ item.title }}</h3><p>{{ item.text }}</p></article></div></div></section>
  <section class="section dark-section"><div class="wrap outcomes-grid"><div data-reveal><p class="eyebrow">Built around your brief</p><h2>{{ service.benefit }}</h2><ul class="benefit-list"><li v-for="benefit in service.benefits" :key="benefit">{{ benefit }}</li></ul></div><div class="deliverables" data-reveal><h3>Your deliverables</h3><ul><li v-for="item in service.deliverables" :key="item">{{ item }}</li></ul><p class="caption">Output formats, coverage, editing and delivery dates are agreed before the operation.</p></div></div></section>
</template>
