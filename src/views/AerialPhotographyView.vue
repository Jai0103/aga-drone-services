<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue'
import ServiceContent from '../components/ServiceContent.vue'
import ImageGallery from '../components/ImageGallery.vue'
import VideoShowcase from '../components/VideoShowcase.vue'
import ApproachSection from '../components/ApproachSection.vue'
import ContactCTA from '../components/ContactCTA.vue'
import { services } from '../data/services'
import { useScrollReveal } from '../composables/useScrollReveal'
const service = services[0]!
useScrollReveal()
</script>
<template><HeroSection :title="service.headline" :description="service.description" :image="service.image" :alt="service.alt" label="Aerial photography & videography"/><ServiceContent :service="service"/><section class="section"><div class="wrap"><div class="section-heading" data-reveal><p class="eyebrow">The aerial gallery</p><h2>Space. Scale. A sense of place.</h2><p>A visual direction for your next story. Select an image to explore.</p></div><ImageGallery/></div></section><section class="section soft-section"><div class="wrap"><div class="section-heading" data-reveal><p class="eyebrow">Video showcase</p><h2>Bring the bigger picture to life.</h2></div><VideoShowcase/></div></section><ApproachSection/><ContactCTA/></template>
