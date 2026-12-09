<script setup lang="ts">
import {
  Camera,
  Building2,
  ScanEye,
  ShieldCheck,
  FolderOpen,
  SlidersHorizontal,
  MapPin,
  Focus,
  Check,
} from "@lucide/vue";
import HeroSection from "../components/HeroSection.vue";
import AssetImage from "../components/AssetImage.vue";
import ServiceExplorer from "../components/ServiceExplorer.vue";
import FAQSection from "../components/FAQSection.vue";
import ContactCTA from "../components/ContactCTA.vue";
import ApproachSection from "../components/ApproachSection.vue";
import { overviewFaqs } from "../data/serviceDetails";
import { useScrollReveal } from "../composables/useScrollReveal";
useScrollReveal();
const sectors = [
  {
    icon: Building2,
    title: "Construction & infrastructure",
    text: "Periodic site overviews, milestone records and visual updates for project stakeholders.",
    route: "/construction-monitoring",
  },
  {
    icon: Camera,
    title: "Property & development",
    text: "Architectural context, development showcases and aerial content for property communications.",
    route: "/aerial-photography",
  },
  {
    icon: ScanEye,
    title: "Facilities & pest management",
    text: "External roof and drainage views to help professional teams prioritise follow-up inspections.",
    route: "/pest-monitoring",
  },
  {
    icon: Focus,
    title: "Corporate communications",
    text: "A consistent aerial media library for presentations, corporate stories and promotional content.",
    route: "/aerial-photography",
  },
];
const principles = [
  {
    icon: ShieldCheck,
    title: "Plan before flight",
    text: "Site suitability, access, operational risks and applicable permissions shape the capture plan.",
  },
  {
    icon: SlidersHorizontal,
    title: "Scope around your needs",
    text: "Agree the viewpoints, visit frequency, editing requirements and intended use before capture.",
  },
  {
    icon: FolderOpen,
    title: "Deliver with clarity",
    text: "Organised visual files, agreed formats and clearly stated limitations make the handover more useful.",
  },
];
</script>
<template>
  <HeroSection
    home
    title="See more.&#10;Move forward."
    description="Aerial imagery, construction progress and visual monitoring. Drone services that turn a wider perspective into something your business can use."
    image="images/home/drone-hero.webp"
    alt="AI-generated enterprise drone above a Singapore rooftop"
    label="Apollo Global Academy · Drone solutions"
  />
  <section class="section perspective-section">
    <div class="wrap perspective-layout">
      <div class="perspective-heading" data-reveal>
        <p class="eyebrow">The advantage of perspective</p>
        <h2>Above the site.<br /><span>Closer to what matters.</span></h2>
      </div>
      <div class="perspective-copy" data-reveal>
        <p class="lead">A better view should lead to a better understanding.</p>
        <p>
          Aerial imagery reveals how a property sits in its surroundings. Repeat
          capture shows how a construction site is changing. External visual
          monitoring helps teams identify where a closer look may be needed.
        </p>
        <p>
          Our starting point is your business requirement. We define what needs
          to be seen, plan how to capture it responsibly and agree how the
          outputs will support your team.
        </p>
      </div>
    </div>
    <div class="wrap perspective-strip">
      <span><Check :size="17" />A clear capture brief</span
      ><span><Check :size="17" />A considered operation</span
      ><span><Check :size="17" />An organised handover</span>
    </div>
  </section>
  <section id="services" class="section capability-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">Explore our capabilities</p>
          <h2>Choose your<br /><span>perspective.</span></h2>
        </div>
        <p>
          Three focused applications. One considered approach to getting the
          view your business needs.
        </p>
      </div>
      <ServiceExplorer />
    </div>
  </section>
  <section class="outcome-feature">
    <AssetImage
      src="images/aerial/architecture.webp"
      alt="AI-generated aerial illustration of Singapore’s waterfront architecture"
    />
    <div class="outcome-feature-shade"></div>
    <div class="wrap outcome-feature-content">
      <p class="eyebrow">A view with a job to do</p>
      <h2>Make the complex<br />easier to communicate.</h2>
      <p>
        From the boardroom to the site office, the right visual record gives
        people a shared point of reference.
      </p>
      <div class="outcome-points">
        <div>
          <span>For your audience</span>
          <h3>See the whole setting.</h3>
          <p>
            Show scale, location and the relationship between buildings, spaces
            and surroundings.
          </p>
        </div>
        <div>
          <span>For your project team</span>
          <h3>Track visible change.</h3>
          <p>
            Use agreed viewpoints and organised records to explain development
            over time.
          </p>
        </div>
        <div>
          <span>For your specialists</span>
          <h3>Focus the follow-up.</h3>
          <p>
            Give facilities and pest professionals an aerial view of selected
            external areas.
          </p>
        </div>
      </div>
      <p class="image-disclosure">
        AI-generated illustration · Not a client project
      </p>
    </div>
  </section>
  <section class="section sectors-section">
    <div class="wrap">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">Designed around your working world</p>
        <h2>Different sites.<br />Specific priorities.</h2>
        <p>
          We help define the capture around the people who will use the output
          and the questions they need to answer.
        </p>
      </div>
      <div class="sector-grid">
        <RouterLink
          v-for="sector in sectors"
          :key="sector.title"
          :to="sector.route"
          class="sector-item"
          data-reveal
          ><component :is="sector.icon" :size="30" :stroke-width="1.3" />
          <h3>{{ sector.title }}</h3>
          <p>{{ sector.text }}</p>
          <span class="text-link"
            >Explore relevant capabilities</span
          ></RouterLink
        >
      </div>
    </div>
  </section>
  <section class="section expertise-section">
    <div class="wrap expertise-layout">
      <div class="expertise-image">
        <AssetImage
          src="images/home/operator.webp"
          alt="AI-generated illustration of a professional operator preparing a rooftop drone operation"
        />
        <div class="image-stamp">
          <MapPin :size="17" /><span>PLANNED AROUND YOUR SITE</span>
        </div>
        <span class="image-disclosure"
          >AI-generated illustration · Not an AGA operation</span
        >
      </div>
      <div class="expertise-copy" data-reveal>
        <p class="eyebrow">The thinking behind the flight</p>
        <h2>Professional starts<br />with preparation.</h2>
        <p>
          Apollo Global Academy’s drone training and assessment background
          informs a practical approach to planning and visual documentation. The
          proposed service scope starts with the site, the task and the outputs
          you need.
        </p>
        <div class="principle-list">
          <article v-for="item in principles" :key="item.title">
            <component :is="item.icon" :size="24" :stroke-width="1.5" />
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
  <ApproachSection />
  <section class="section brief-invitation">
    <div class="wrap">
      <p class="eyebrow">Before the first flight</p>
      <div class="brief-invitation-grid">
        <h2>Bring the objective.<br />We’ll help frame the brief.</h2>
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
          <a
            class="text-link"
            href="https://www.apolloglobalacademy.com/aga-contact-us/"
            >Discuss your requirements</a
          >
        </div>
      </div>
    </div>
  </section>
  <FAQSection :items="overviewFaqs" /><ContactCTA />
</template>
