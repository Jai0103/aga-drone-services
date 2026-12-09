<script setup lang="ts">
import type { Service } from '../data/services'
import AssetImage from './AssetImage.vue'
defineProps<{ service: Service; reverse?: boolean }>()
</script>
<template>
  <article class="service-editorial" :class="{ reverse }" data-reveal><RouterLink class="service-photo" :to="'/' + service.slug" :aria-label="'Explore ' + service.title"><AssetImage :src="service.image" :alt="service.alt"/><span class="photo-caption">ILLUSTRATIVE VISUAL</span></RouterLink><div class="service-copy"><p class="eyebrow">{{ service.shortTitle }}</p><h3>{{ service.title }}</h3><p>{{ service.description }}</p><p class="service-benefit">{{ service.benefit }}</p><RouterLink class="text-link" :to="'/' + service.slug">Explore service</RouterLink></div></article>
</template>
