<script setup lang="ts">
import HeroSection from "../components/HeroSection.vue";
import AssetImage from "../components/AssetImage.vue";
import ServiceExplorer from "../components/ServiceExplorer.vue";
import IndustryShowcase from "../components/IndustryShowcase.vue";
import FAQSection from "../components/FAQSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ApproachSection from "../components/ApproachSection.vue";
import { overviewFaqs } from "../data/serviceDetails";
import { company } from "../data/company";
import { useScrollReveal } from "../composables/useScrollReveal";
useScrollReveal();
</script>
<template>
  <HeroSection
    home
    title="Aerial Technology.&#10;Real-World Solutions."
    description="Professional drone services for commercial imaging, construction progress documentation and thermal pest monitoring across Singapore."
    image="images/home/drone-hero.webp"
    alt="AI-generated enterprise drone above Singapore’s built environment"
    label="Commercial Drone Solutions | Singapore"
  />
  <section class="section brand-editorial">
    <div class="wrap">
      <p class="eyebrow">01 / Precision. Perspective. Professionalism.</p>
      <h2 data-reveal>
        Aviation Expertise.<br /><span>Commercial Applications.</span>
      </h2>
      <div class="brand-editorial-layout">
        <div class="brand-statement">
          <p class="lead">
            Flight planning. Imaging technology. Structured service delivery.
          </p>
          <p>
            Apollo Global Academy brings together drone operations, training and
            assessment expertise to support Singapore’s commercial and built
            environment sectors.
          </p>
          <p>
            Each assignment starts with operational objectives: the area to
            cover, the images to capture and how the records will be used.
            Flight planning, suitable personnel, equipment selection and
            applicable permissions shape the scope.
          </p>
          <div class="brand-principles">
            <span>A clear capture brief</span><span>A considered operation</span
            ><span>An organised handover</span>
          </div>
        </div>
        <figure class="brand-portrait">
          <AssetImage
            src="images/home/operator.webp"
            alt="AI-generated illustration of professional drone preparation"
          />
          <figcaption>
            Preparation before perspective.<br /><span
              >AI-generated illustration · Not an AGA operation</span
            >
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
  <section id="services" class="section signature-section">
    <div class="wrap chapter-heading">
      <p class="eyebrow">02 / Our signature services</p>
      <h2>Commercial imaging.<br />Project records. Thermal monitoring.</h2>
      <p>
        Purposeful aerial solutions for the people who need to understand,
        communicate and act.
      </p>
    </div>
    <ServiceExplorer />
  </section>
  <IndustryShowcase />
  <ApproachSection />
  <section class="section enquiry-editorial">
    <div class="wrap">
      <p class="eyebrow">Before the first flight</p>
      <div class="enquiry-editorial-grid">
        <h2>A clear brief.<br />An achievable capture plan.</h2>
        <div>
          <p>
            Include your project location, required service, intended
            application, preferred schedule, monitoring frequency and required
            deliverables.
          </p>
          <ul>
            <li>One-off capture or repeat visits</li>
            <li>Stills, footage or selected visual records</li>
            <li>Editing, annotations and file organisation</li>
          </ul>
          <a class="text-link" :href="company.contact">Discuss Your Project</a>
        </div>
      </div>
    </div>
  </section>
  <FAQSection :items="overviewFaqs" /><ContactCTA />
</template>
