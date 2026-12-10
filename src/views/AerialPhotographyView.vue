<script setup lang="ts">
import AssetImage from "../components/AssetImage.vue";
import ServiceContent from "../components/ServiceContent.vue";
import ImageGallery from "../components/ImageGallery.vue";
import VideoShowcase from "../components/VideoShowcase.vue";
import ServicePlanning from "../components/ServicePlanning.vue";
import ApproachSection from "../components/ApproachSection.vue";
import FAQSection from "../components/FAQSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ServiceNav from "../components/ServiceNav.vue";
import { services } from "../data/services";
import { details } from "../data/serviceDetails";
import { company } from "../data/company";
import { useScrollReveal } from "../composables/useScrollReveal";
const service = services[0]!;
useScrollReveal();
</script>
<template>
  <div class="portfolio-page">
    <header class="portfolio-opening">
      <div class="wrap">
        <p class="eyebrow">Commercial Aerial Imaging</p>
        <h1>Exceptional Views.<br /><span>Powerful Visual Stories.</span></h1>
        <div class="portfolio-opening-bottom">
          <p>{{ service.description }}</p>
          <a class="text-link" :href="company.contact"
            >Discuss Your Aerial Imaging Project</a
          >
        </div>
      </div>
      <figure class="portfolio-panorama">
        <AssetImage :src="service.image" :alt="service.alt" eager />
        <figcaption>
          Singapore / An illustrative perspective<br />AI-generated imagery ·
          Not an AGA project
        </figcaption>
      </figure>
    </header>
    <ServiceNav />
    <section class="section photographic-index">
      <div class="wrap">
        <div class="portfolio-gallery-heading">
          <p class="eyebrow">The photographic collection</p>
          <h2>Architecture. Infrastructure.<br />Commercial character.</h2>
          <p>
            Architecture in context. Developments at scale. A visual direction
            for the story your business needs to tell. Select an image to
            explore.
          </p>
        </div>
        <ImageGallery />
      </div>
    </section>
    <ServiceContent :service="service" variant="aerial" />

    <ServicePlanning :service="service" /><ApproachSection /><FAQSection
      :items="details[service.slug]!.faqs"
      :title="'The details,\nconsidered.'"
    /><ContactCTA />
  </div>
</template>
