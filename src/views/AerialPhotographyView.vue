<script setup lang="ts">
import HeroSection from "../components/HeroSection.vue";
import ServiceContent from "../components/ServiceContent.vue";
import ImageGallery from "../components/ImageGallery.vue";
import VideoShowcase from "../components/VideoShowcase.vue";
import ApproachSection from "../components/ApproachSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ServiceNav from "../components/ServiceNav.vue";
import ServicePlanning from "../components/ServicePlanning.vue";
import FAQSection from "../components/FAQSection.vue";
import { details } from "../data/serviceDetails";
import { services } from "../data/services";
import { useScrollReveal } from "../composables/useScrollReveal";
const service = services[0]!;
useScrollReveal();
</script>
<template>
  <HeroSection
    :title="service.headline"
    :description="service.description"
    :image="service.image"
    :alt="service.alt"
    label="Aerial photography & videography"
  /><ServiceNav /><ServiceContent :service="service" />
  <section class="section gallery-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">The aerial gallery</p>
          <h2>Space. Scale.<br />A sense of place.</h2>
        </div>
        <p>
          Architecture in context. Developments at scale. A visual direction for
          the story your business needs to tell. Select an image to explore.
        </p>
      </div>
      <ImageGallery />
    </div>
  </section>
  <section class="section soft-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">A story in motion</p>
          <h2>Let the setting<br />speak for itself.</h2>
        </div>
        <p>
          Movement can connect a property to its surroundings, reveal an
          architectural detail or introduce the scale of a development. The
          sequence should serve the story.
        </p>
      </div>
      <VideoShowcase />
    </div>
  </section>
  <ServicePlanning :service="service" /><ApproachSection /><FAQSection
    :items="details[service.slug]!.faqs"
    :title="'The details,\nconsidered.'"
  /><ContactCTA />
</template>
