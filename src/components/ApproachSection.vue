<script setup lang="ts">
import { approach } from '../data/services'
</script>
<template><section class="section approach-section"><div class="wrap"><div class="section-heading" data-reveal><p class="eyebrow">Our approach</p><h2>Considered at every stage.</h2><p>A clear brief. A planned operation. Useful visual outputs.</p></div><ol class="approach-grid"><li v-for="step in approach" :key="step.title" data-reveal><h3>{{ step.title }}</h3><p>{{ step.text }}</p></li></ol><p class="caption">Each flight is subject to site suitability, weather, airspace restrictions and applicable permissions. Training approval does not itself authorise every commercial operation.</p></div></section></template>
