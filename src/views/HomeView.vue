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
    title="Perspective.&#10;With purpose."
    description="Professional aerial imagery, construction documentation and visual monitoring. A wider view, shaped around the way your business works."
    image="images/home/drone-hero.webp"
    alt="AI-generated enterprise drone above Singapore’s built environment"
    label="Apollo Global Academy / Drone services / Singapore"
  />
  <section class="section brand-editorial">
    <div class="wrap">
      <p class="eyebrow">01 / Precision. Perspective. Professionalism.</p>
      <h2 data-reveal>
        Above the everyday.<br /><span>Closer to what matters.</span>
      </h2>
      <div class="brand-editorial-layout">
        <div class="brand-statement">
          <p class="lead">
            A better view should lead<br />to a better understanding.
          </p>
          <p>
            Aerial imagery reveals how a property sits in its surroundings.
            Repeat capture shows how a construction site is changing. External
            visual monitoring helps teams identify where a closer look may be
            needed.
          </p>
          <p>
            Our starting point is your business requirement. We define what
            needs to be seen, plan how to capture it responsibly and agree how
            the outputs will support your team.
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
      <h2>Three disciplines.<br />One considered perspective.</h2>
      <p>
        Purposeful aerial solutions for the people who need to understand,
        communicate and act.
      </p>
    </div>
    <ServiceExplorer />
  </section>
  <section class="section business-editorial">
    <div class="wrap">
      <p class="eyebrow">03 / Business value</p>
      <h2 data-reveal>Make the bigger picture<br />part of the decision.</h2>
      <div class="business-layout">
        <AssetImage
          src="images/aerial/architecture.webp"
          alt="AI-generated Singapore architectural panorama"
        />
        <dl>
          <div>
            <dt>Communicate scale.</dt>
            <dd>
              Show the setting, the architecture and the relationship between
              buildings, spaces and surroundings. Give your audience the
              complete picture.
            </dd>
          </div>
          <div>
            <dt>Follow visible change.</dt>
            <dd>
              Use agreed viewpoints and organised visual records to explain
              development over time and give stakeholders a shared point of
              reference.
            </dd>
          </div>
          <div>
            <dt>Prioritise the follow-up.</dt>
            <dd>
              Help facilities and pest professionals review selected external
              areas before deciding where a closer inspection is needed.
            </dd>
          </div>
        </dl>
      </div>
      <p class="caption">
        Illustrative imagery · Not a client project. Visual records support
        professional interpretation and do not replace specialist assessments.
      </p>
    </div>
  </section>
  <IndustryShowcase />
  <section class="section practice-editorial">
    <div class="wrap">
      <p class="eyebrow">05 / The thinking behind the flight</p>
      <div class="practice-title">
        <h2 data-reveal>Professional begins<br />before take-off.</h2>
        <p>
          Apollo Global Academy’s drone training and assessment background
          informs a practical approach to planning and visual documentation. The
          proposed scope starts with the site, the task and the outputs you
          need.
        </p>
      </div>
      <div class="practice-record">
        <AssetImage
          src="images/home/operator.webp"
          alt="AI-generated illustration of an operator preparing a drone operation"
        />
        <div>
          <article>
            <h3>Plan before flight.</h3>
            <p>
              Site suitability, access, operational risks and applicable
              permissions shape the capture plan. Personnel and equipment must
              be appropriate for the agreed operation.
            </p>
          </article>
          <article>
            <h3>Scope around your needs.</h3>
            <p>
              Agree the viewpoints, visit frequency, editing requirements and
              intended use before capture.
            </p>
          </article>
          <article>
            <h3>Deliver with clarity.</h3>
            <p>
              Organised visual files, agreed formats and clearly stated
              limitations make the handover more useful.
            </p>
          </article>
          <a class="text-link" :href="company.contact"
            >Discuss your requirements</a
          >
          <p class="caption">
            AI-generated illustration · Not an AGA operation or evidence of
            equipment ownership.
          </p>
        </div>
      </div>
    </div>
  </section>
  <ApproachSection />
  <section class="section enquiry-editorial">
    <div class="wrap">
      <p class="eyebrow">Before the first flight</p>
      <div class="enquiry-editorial-grid">
        <h2>Bring the objective.<br />We’ll frame the brief.</h2>
        <div>
          <p>
            Share your site location, intended use, preferred timing and the
            outputs your team needs. We can then discuss a suitable capture
            plan, scope and delivery format.
          </p>
          <ul>
            <li>One-off capture or repeat visits</li>
            <li>Stills, footage or selected visual records</li>
            <li>Editing, annotations and file organisation</li>
          </ul>
          <a class="text-link" :href="company.contact"
            >Start with your requirements</a
          >
        </div>
      </div>
    </div>
  </section>
  <FAQSection :items="overviewFaqs" /><ContactCTA />
</template>
