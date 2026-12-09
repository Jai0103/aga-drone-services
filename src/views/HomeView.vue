<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue'
import ServiceSection from '../components/ServiceSection.vue'
import ContactCTA from '../components/ContactCTA.vue'
import ApproachSection from '../components/ApproachSection.vue'
import { services } from '../data/services'
import { company } from '../data/company'
import { useScrollReveal } from '../composables/useScrollReveal'
useScrollReveal()
const industries = ['Construction & infrastructure', 'Property development', 'Facilities management', 'Commercial & industrial properties', 'Pest management', 'Corporate marketing & communications']
const qualities = [
  {title:'People who understand flight.',text:'A service approach informed by AGA’s drone training and assessment background, with personnel and equipment selected for the agreed operation.'},
  {title:'Safety built into the plan.',text:'Site assessment, operational planning and a review of applicable aviation requirements before any flight takes place.'},
  {title:'Outputs with a purpose.',text:'Reliable visual documentation, organised for your team and tailored to the decisions and communications it needs to support.'},
]
</script>
<template>
  <HeroSection home title="A new perspective.&#10;Greater possibilities." description="Professional drone solutions for smarter operations, better visibility and informed decision-making." image="images/home/drone-hero.webp" alt="AI-generated enterprise drone above Singapore’s built environment" label="Apollo Global Academy · Singapore"/>
  <section class="intro-section section"><div class="wrap intro-grid" data-reveal><div><p class="eyebrow">Beyond the everyday view</p><p class="section-side-note">Aerial expertise.<br/>Practical business applications.</p></div><div><h2>A wider view.<br/>A clearer way forward.</h2><p class="lead">From telling a property’s story to keeping a construction team informed, the right aerial perspective makes complex spaces easier to understand.</p><p>Apollo Global Academy brings its drone training and assessment background to a considered approach to commercial drone services. We start with your objectives, plan around your site and focus on the visual outputs your team needs.</p><a class="text-link" :href="company.website">Discover Apollo Global Academy</a></div></div></section>
  <section id="services" class="section services-section"><div class="wrap"><div class="section-heading" data-reveal><p class="eyebrow">Our drone services</p><h2>One perspective.<br/>Many possibilities.</h2><p>Purposeful aerial solutions for the way your business works.</p></div><ServiceSection v-for="(service,i) in services" :key="service.slug" :service="service" :reverse="i % 2 === 1"/></div></section>
  <section class="section dark-section industries-section"><div class="wrap"><div class="split-heading" data-reveal><div><p class="eyebrow">Industries we support</p><h2>Built for your<br/>working world.</h2></div><p>Different sites. Different priorities.<br/>A service scope shaped around yours.</p></div><ul class="industry-list"><li v-for="industry in industries" :key="industry" data-reveal>{{ industry }}</li></ul></div></section>
  <section class="section"><div class="wrap"><div class="section-heading" data-reveal><p class="eyebrow">Why Apollo Global Academy</p><h2>Expertise behind every perspective.</h2></div><div class="qualities-grid"><article v-for="quality in qualities" :key="quality.title" data-reveal><h3>{{ quality.title }}</h3><p>{{ quality.text }}</p></article></div></div></section>
  <ApproachSection/><ContactCTA/>
</template>
