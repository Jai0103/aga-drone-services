<script setup lang="ts">
import AssetImage from "../components/AssetImage.vue";
import InspectionHotspots from "../components/InspectionHotspots.vue";
import ServiceContent from "../components/ServiceContent.vue";
import ServicePlanning from "../components/ServicePlanning.vue";
import ApproachSection from "../components/ApproachSection.vue";
import FAQSection from "../components/FAQSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ServiceNav from "../components/ServiceNav.vue";
import { services } from "../data/services";
import { details } from "../data/serviceDetails";
import { useScrollReveal } from "../composables/useScrollReveal";
const service = services[2]!;
useScrollReveal();
</script>
<template>
  <div class="monitoring-page">
    <header class="monitoring-opening wrap">
      <div class="monitoring-opening-copy">
        <p class="eyebrow">03 / Drone pest control monitoring</p>
        <h1>Smarter<br />monitoring.<br /><span>Informed action.</span></h1>
        <p class="lead">{{ service.description }}</p>
        <RouterLink
          class="text-link"
          :to="{ path: $route.path, hash: '#observations' }"
          >Explore the observation example</RouterLink
        >
        <div class="monitoring-position">
          <p class="eyebrow">A supporting perspective</p>
          <p>
            Proactive prevention starts with informed follow-up. Visual
            monitoring supports your professional team; it does not replace
            physical inspection or confirm pest activity.
          </p>
        </div>
      </div>
      <figure class="monitoring-portrait">
        <AssetImage :src="service.image" :alt="service.alt" eager />
        <figcaption>
          Roof surfaces / External drainage / Selected review areas<br /><span
            >AI-generated illustration · Not a finding or an AGA operation</span
          >
        </figcaption>
      </figure>
    </header>
    <ServiceNav />
    <section class="monitoring-boundary">
      <div class="wrap">
        <strong>Supporting pest professionals.</strong>
        <p>
          Visual monitoring does not independently confirm mosquito breeding,
          diagnose infestations or detect all pests. This service does not
          include pesticide spraying or pest treatment.
        </p>
      </div>
    </section>
    <div id="observations"><InspectionHotspots /></div>
    <ServiceContent :service="service" variant="monitoring" /><ServicePlanning
      :service="service"
    /><ApproachSection /><FAQSection
      :items="details[service.slug]!.faqs"
      :title="'A supporting role.\nClearly defined.'"
    /><ContactCTA />
  </div>
</template>
