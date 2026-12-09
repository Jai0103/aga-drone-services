<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue'
import ServiceContent from '../components/ServiceContent.vue'
import ComparisonSlider from '../components/ComparisonSlider.vue'
import ProgressTimeline from '../components/ProgressTimeline.vue'
import ApproachSection from '../components/ApproachSection.vue'
import ContactCTA from '../components/ContactCTA.vue'
import { services } from '../data/services'
import { useScrollReveal } from '../composables/useScrollReveal'
const service = services[1]!
useScrollReveal()
</script>
<template><HeroSection :title="service.headline" :description="service.description" :image="service.image" :alt="service.alt" label="Construction project progress monitoring"/><ServiceContent :service="service"/><section class="section"><div class="wrap"><div class="section-heading" data-reveal><p class="eyebrow">Progress in perspective</p><h2>See how the story develops.</h2><p>Explore a demonstration of two illustrative construction stages.</p></div><ComparisonSlider/></div></section><section class="section soft-section"><div class="wrap"><div class="section-heading" data-reveal><p class="eyebrow">A visual project record</p><h2>Follow every milestone.</h2><p>Select a sample stage to explore the documentation approach.</p></div><ProgressTimeline/></div></section><ApproachSection/><ContactCTA/></template>
