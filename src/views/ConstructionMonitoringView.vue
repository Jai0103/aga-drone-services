<script setup lang="ts">
import HeroSection from "../components/HeroSection.vue";
import ServiceContent from "../components/ServiceContent.vue";
import ComparisonSlider from "../components/ComparisonSlider.vue";
import ProgressTimeline from "../components/ProgressTimeline.vue";
import ApproachSection from "../components/ApproachSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ServiceNav from "../components/ServiceNav.vue";
import ServicePlanning from "../components/ServicePlanning.vue";
import FAQSection from "../components/FAQSection.vue";
import { details } from "../data/serviceDetails";
import { services } from "../data/services";
import { useScrollReveal } from "../composables/useScrollReveal";
const service = services[1]!;
useScrollReveal();
</script>
<template>
  <HeroSection
    :title="service.headline"
    :description="service.description"
    :image="service.image"
    :alt="service.alt"
    label="Construction project progress monitoring"
  /><ServiceNav /><ServiceContent :service="service" />
  <section class="section comparison-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">Progress in perspective</p>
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
  <section class="section soft-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">A visual project record</p>
          <h2>Every stage.<br />Part of the same story.</h2>
        </div>
        <p>
          Select a sample milestone to see how visual documentation can support
          a project from early works to handover. This is an illustrative
          workflow, not an actual project timeline.
        </p>
      </div>
      <ProgressTimeline />
    </div>
  </section>
  <ServicePlanning :service="service" /><ApproachSection /><FAQSection
    :items="details[service.slug]!.faqs"
    :title="'Clear expectations.\nBetter records.'"
  /><ContactCTA />
</template>
