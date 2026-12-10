<script setup lang="ts">
import AssetImage from "../components/AssetImage.vue";
import ServiceContent from "../components/ServiceContent.vue";
import ComparisonSlider from "../components/ComparisonSlider.vue";
import ConstructionDelivery from "../components/ConstructionDelivery.vue";
import ProgressTimeline from "../components/ProgressTimeline.vue";
import ServicePlanning from "../components/ServicePlanning.vue";
import ApproachSection from "../components/ApproachSection.vue";
import FAQSection from "../components/FAQSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ServiceNav from "../components/ServiceNav.vue";
import { services } from "../data/services";
import { details } from "../data/serviceDetails";
import { useScrollReveal } from "../composables/useScrollReveal";
const service = services[1]!;
useScrollReveal();
</script>
<template>
  <div class="construction-page">
    <header class="journal-opening">
      <div class="wrap">
        <p class="eyebrow">Aerial Construction Documentation</p>
        <div class="journal-title">
          <h1>
            Every Stage. Every Milestone.<br /><span>Clearly Documented.</span>
          </h1>
          <div>
            <p>{{ service.description }}</p>
            <RouterLink
              class="text-link"
              :to="{ path: $route.path, hash: '#comparison' }"
              >Compare illustrative stages</RouterLink
            >
          </div>
        </div>
        <a
          class="text-link journal-enquiry"
          href="https://www.apolloglobalacademy.com/aga-contact-us/"
          >Discuss Your Construction Project</a
        >
        <div class="journal-register">
          <span>VISUAL DOCUMENTATION</span><span>REPEAT VIEWPOINTS</span
          ><span>MILESTONE RECORDS</span>
        </div>
      </div>
      <figure class="journal-panorama">
        <AssetImage :src="service.image" :alt="service.alt" eager />
        <figcaption>
          Illustrative construction stage / Not an actual AGA project
        </figcaption>
      </figure>
    </header>
    <ServiceNav />
    <section id="comparison" class="section journal-comparison">
      <div class="wrap">
        <div class="journal-comparison-heading">
          <div>
            <p class="eyebrow">Progress / In comparison</p>
            <h2>Change you can<br />put side by side.</h2>
          </div>
          <p>
            Compare two illustrative stages using the slider. A repeatable
            viewpoint gives stakeholders a useful reference for visible change,
            while the project team provides the technical interpretation.
          </p>
        </div>
        <ComparisonSlider />
      </div>
    </section>
    <section class="section journal-timeline">
      <div class="wrap">
        <p class="eyebrow">A photographic project record</p>
        <div class="chapter-heading">
          <h2>Every stage.<br />Part of the same story.</h2>
          <p>
            Select a sample milestone to explore how visual documentation can
            support a project from early works to handover. This is an
            illustrative workflow, not an actual project timeline.
          </p>
        </div>
        <ProgressTimeline />
      </div>
    </section>
    <ConstructionDelivery /><ServiceContent
      :service="service"
      variant="construction"
    /><ServicePlanning :service="service" /><ApproachSection /><FAQSection
      :items="details[service.slug]!.faqs"
      :title="'Clear expectations.\nBetter records.'"
    /><ContactCTA />
  </div>
</template>
