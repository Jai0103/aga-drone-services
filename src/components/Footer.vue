<script setup lang="ts">
import { company, asset } from '../data/company'
import { services } from '../data/services'
</script>
<template>
  <footer class="site-footer"><div class="wrap footer-grid"><div><a :href="company.website"><img class="footer-logo" :src="asset('images/branding/aga-logo.png')" alt="Apollo Global Academy" width="230" height="51" /></a><p>New perspectives.<br />Practical possibilities.</p><p class="muted">Commercial drone services · Singapore</p></div><div><h3>Drone services</h3><RouterLink to="/">Overview</RouterLink><RouterLink v-for="s in services" :key="s.slug" :to="'/' + s.slug">{{ s.shortTitle }}</RouterLink></div><div><h3>Let’s talk</h3><a :href="'mailto:' + company.email">{{ company.email }}</a><a :href="company.phoneHref">{{ company.phone }}</a><a :href="company.website">Visit the corporate website</a></div></div><div class="wrap footer-bottom"><span>© {{ new Date().getFullYear() }} Apollo Global Academy</span><span>Website Prototype – For Marketing Review</span></div></footer>
</template>
