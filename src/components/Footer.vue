<script setup lang="ts">
import { company, asset, corporateLinks } from "../data/company";
import { services } from "../data/services";
</script>
<template>
  <footer class="site-footer atelier-footer">
    <div class="wrap footer-signature">
      <a :href="company.website" class="footer-logo-panel"
        ><img
          :src="asset('images/branding/aga-logo.png')"
          alt="Apollo Global Academy"
          width="230"
          height="51"
      /></a>
      <p>Precision.<br />Perspective. Professionalism.</p>
      <span>COMMERCIAL DRONE SERVICES<br />SINGAPORE</span>
    </div>
    <div class="wrap footer-grid">
      <div>
        <h3>Drone services</h3>
        <RouterLink to="/">Overview</RouterLink
        ><RouterLink
          v-for="service in services"
          :key="service.slug"
          :to="'/' + service.slug"
          >{{ service.title }}</RouterLink
        >
      </div>
      <div>
        <h3>Apollo Global Academy</h3>
        <a v-for="link in corporateLinks" :key="link.label" :href="link.href">{{
          link.label
        }}</a>
      </div>
      <div>
        <h3>Let’s talk</h3>
        <a :href="company.contact">Contact our team</a
        ><a :href="'mailto:' + company.email">{{ company.email }}</a
        ><a :href="company.phoneHref">{{ company.phone }}</a>
      </div>
      <div class="footer-editorial-note">
        <h3>A considered perspective</h3>
        <p>
          Planned around your requirements.<br />Captured for a purpose.<br />Delivered
          for your team.
        </p>
        <p class="footer-disclosure">
          Supplied project photographs, representative photography, labelled
          illustrations and approved historical inspection references are used.
          Historical images are not AGA projects.
        </p>
      </div>
    </div>
    <div class="footer-colophon">
      <div class="wrap">
        <span>© {{ new Date().getFullYear() }} Apollo Global Academy</span
        ><span>Website Prototype – For Marketing Review</span>
      </div>
    </div>
  </footer>
</template>
