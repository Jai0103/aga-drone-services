<script setup lang="ts">
import { company, asset, corporateLinks } from "../data/company";
import { services } from "../data/services";
</script>
<template>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a :href="company.website" class="footer-logo-panel"
          ><img
            :src="asset('images/branding/aga-logo.png')"
            alt="Apollo Global Academy"
            width="230"
            height="51"
        /></a>
        <p>New perspectives.<br />Practical possibilities.</p>
        <span>Commercial drone solutions · Singapore</span>
      </div>
      <div>
        <h3>Explore capabilities</h3>
        <RouterLink to="/">Drone services overview</RouterLink
        ><RouterLink v-for="s in services" :key="s.slug" :to="'/' + s.slug">{{
          s.shortTitle
        }}</RouterLink>
      </div>
      <div>
        <h3>Apollo Global Academy</h3>
        <a v-for="link in corporateLinks" :key="link.label" :href="link.href">{{
          link.label
        }}</a>
      </div>
      <div>
        <h3>Start a conversation</h3>
        <a :href="company.contact">Contact our team</a
        ><a :href="'mailto:' + company.email">{{ company.email }}</a
        ><a :href="company.phoneHref">{{ company.phone }}</a>
        <p class="footer-disclosure">
          Scene imagery is illustrative. No client projects are represented.
        </p>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <span>© {{ new Date().getFullYear() }} Apollo Global Academy</span
      ><span>Website Prototype – For Marketing Review</span>
    </div>
  </footer>
</template>
