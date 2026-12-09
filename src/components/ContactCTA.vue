<script setup lang="ts">
import { Mail, Phone, Focus } from "@lucide/vue";
import { company } from "../data/company";
</script>
<template>
  <section class="contact-cta">
    <div class="wrap">
      <div class="contact-cta-top">
        <p class="eyebrow">Your next perspective starts here</p>
        <Focus :size="35" :stroke-width="1" aria-hidden="true" />
      </div>
      <div class="contact-grid">
        <h2>What would a<br /><span>better view change?</span></h2>
        <div>
          <p>
            Tell us what you need to see, document or communicate. Let’s define
            a drone service around your business.
          </p>
          <a class="button button-white" :href="company.contact"
            >Discuss your project</a
          >
          <div class="contact-direct">
            <a :href="'mailto:' + company.email"
              ><Mail :size="17" />{{ company.email }}</a
            ><a :href="company.phoneHref"
              ><Phone :size="17" />{{ company.phone }}</a
            >
          </div>
        </div>
      </div>
      <div class="contact-cta-bottom">
        <span>SINGAPORE · COMMERCIAL DRONE SERVICES</span
        ><span>Scope and feasibility confirmed following enquiry.</span>
      </div>
    </div>
  </section>
</template>
