<script setup lang="ts">
import HeroSection from "../components/HeroSection.vue";
import ServiceContent from "../components/ServiceContent.vue";
import AssetImage from "../components/AssetImage.vue";
import ApproachSection from "../components/ApproachSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ServiceNav from "../components/ServiceNav.vue";
import ServicePlanning from "../components/ServicePlanning.vue";
import FAQSection from "../components/FAQSection.vue";
import { details } from "../data/serviceDetails";
import { services } from "../data/services";
import { useScrollReveal } from "../composables/useScrollReveal";
const service = services[2]!;
useScrollReveal();
</script>
<template>
  <HeroSection
    :title="service.headline"
    :description="service.description"
    :image="service.image"
    :alt="service.alt"
    label="Drone pest control monitoring"
  /><ServiceNav />
  <section class="scope-note">
    <div class="wrap">
      <strong>Supporting pest professionals.</strong>
      <p>
        Visual monitoring helps direct follow-up inspection. It does not confirm
        mosquito breeding, diagnose infestations, detect all pests or provide
        pest treatment. No pesticide spraying is offered.
      </p>
    </div>
  </section>
  <ServiceContent :service="service" />
  <section class="section annotation-section">
    <div class="wrap annotated-grid">
      <div class="annotated-image">
        <AssetImage :src="service.image" :alt="service.alt" /><span
          class="annotation annotation-one"
          >Roof drainage · review area</span
        ><span class="annotation annotation-two">Gutter line · review area</span
        ><span class="image-disclosure">Illustrative annotations only</span>
      </div>
      <div data-reveal>
        <p class="eyebrow">From observation to follow-up</p>
        <h2>Make the next<br />inspection informed.</h2>
        <p>
          Annotated images connect a visible feature to a location for
          professional review. The record should make clear what was visible,
          what may warrant follow-up and what the image could not establish.
        </p>
        <ul class="annotation-key">
          <li>
            <strong>Observation</strong
            ><span>A feature visible in the aerial image.</span>
          </li>
          <li>
            <strong>Location</strong
            ><span>An agreed area reference, where available.</span>
          </li>
          <li>
            <strong>Follow-up</strong
            ><span>Review by the responsible professional team.</span>
          </li>
        </ul>
        <p class="caption">
          Example review areas only. These labels are not findings, confirmed
          defects or evidence of pests.
        </p>
      </div>
    </div>
  </section>
  <ServicePlanning :service="service" /><ApproachSection /><FAQSection
    :items="details[service.slug]!.faqs"
    :title="'A supporting role.\nClearly defined.'"
  /><ContactCTA />
</template>
