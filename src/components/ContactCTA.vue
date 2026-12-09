<script setup lang="ts">
import { company } from '../data/company'
</script>
<template>
  <section class="contact-cta" data-reveal><div class="wrap contact-grid"><div><p class="eyebrow">Your next perspective</p><h2>Let’s explore what drones<br class="desktop-only" /> can do for your business.</h2></div><div><p>Tell us about your site, your objectives and the view you need.</p><a class="button button-white" :href="company.contact">Make an enquiry</a><a class="contact-email" :href="'mailto:' + company.email">{{ company.email }}</a></div></div></section>
</template>
