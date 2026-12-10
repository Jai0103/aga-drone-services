<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";
const industries = [
  {
    title: "Construction & infrastructure",
    image: "images/construction/project/progress-2025-12.webp",
    text: "Repeat visits and agreed viewpoints support progress reports and milestone records.",
    uses: "Site overviews / Progress comparisons",
    route: "/construction-monitoring",
  },
  {
    title: "Property development",
    image: "images/aerial/residential-architecture.webp",
    text: "Show the architectural form, setting and location context of a development.",
    uses: "Property presentations / Architectural features",
    route: "/aerial-photography",
  },
  {
    title: "Commercial real estate",
    image: "images/aerial/urban-landscape.webp",
    text: "Create an organised image library for commercial property presentations and marketing.",
    uses: "Property context / Promotional content",
    route: "/aerial-photography",
  },
  {
    title: "Facilities management",
    image: "images/pest-monitoring/rooftop.webp",
    text: "Document selected external areas and environmental concerns for follow-up inspection.",
    uses: "External areas / Maintenance planning",
    route: "/pest-monitoring",
  },
  {
    title: "Municipal services",
    image: "images/pest-monitoring/thermal/thermal-rodent-vegetation.webp",
    text: "Thermal and visible-light records support review across open spaces, drainage and waste collection areas.",
    uses: "Area coverage / Targeted ground verification",
    route: "/pest-monitoring",
  },
  {
    title: "Environmental & vector management",
    image: "images/pest-monitoring/thermal/thermal-visual-stagnant-water.webp",
    text: "Review potential water accumulation and visible environmental conditions for qualified assessment.",
    uses: "Water observations / Environmental review",
    route: "/pest-monitoring",
  },
  {
    title: "Pest control service providers",
    image:
      "images/pest-monitoring/thermal/thermal-night-rodent-monitoring.webp",
    text: "Add suitable night-time thermal observation to an existing ground inspection programme.",
    uses: "Thermograms / Ground follow-up planning",
    route: "/pest-monitoring",
  },
  {
    title: "Corporate marketing & communications",
    image: "images/aerial/architecture.webp",
    text: "Plan stills and footage around the audience, publication channels and campaign requirements.",
    uses: "Campaign imagery / Corporate films",
    route: "/aerial-photography",
  },
  {
    title: "Industrial facilities",
    image: "images/aerial/infrastructure.webp",
    text: "Coordinate imaging and environmental monitoring around site access and operational activity.",
    uses: "Agreed capture zones / Organised records",
    route: "/pest-monitoring",
  },
];
const active = ref(0);
function select(index: number, focus = false) {
  active.value = index;
  if (focus) document.getElementById("industry-" + index)?.focus();
}
function keys(event: KeyboardEvent, index: number) {
  let next = index;
  if (event.key === "ArrowDown" || event.key === "ArrowRight")
    next = (index + 1) % industries.length;
  else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
    next = (index + industries.length - 1) % industries.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = industries.length - 1;
  else return;
  event.preventDefault();
  select(next, true);
}
</script>
<template>
  <section class="section industry-experience">
    <div class="wrap">
      <div class="chapter-heading">
        <p class="eyebrow">Industry applications</p>
        <h2>A different view.<br />For your working world.</h2>
      </div>
      <div class="industry-composition">
        <div
          class="industry-selector"
          role="tablist"
          aria-label="Explore industry applications"
          aria-orientation="vertical"
        >
          <button
            v-for="(industry, i) in industries"
            :id="'industry-' + i"
            :key="industry.title"
            role="tab"
            :aria-selected="active === i"
            :tabindex="active === i ? 0 : -1"
            aria-controls="industry-panel"
            @click="select(i)"
            @keydown="keys($event, i)"
          >
            <span>{{ industry.title }}</span><span aria-hidden="true">{{
              active === i ? "−" : "+"
            }}</span>
          </button>
        </div>
        <div
          id="industry-panel"
          class="industry-panel"
          :class="{
            'technical-industry':
              industries[active]!.image.includes('/thermal/'),
          }"
          role="tabpanel"
          :aria-labelledby="'industry-' + active"
          tabindex="0"
        >
          <Transition name="image-crossfade" mode="out-in"
            ><AssetImage
              :key="industries[active]!.image"
              :src="industries[active]!.image"
              :alt="
                industries[active]!.title +
                (active === 0
                  ? ' — supplied project photograph'
                  : active === 0
                    ? ' — supplied project photograph'
                    : active === 0
                      ? ' — supplied project photograph'
                      : ' — representative or historical reference image')
              " /></Transition
          ><span class="image-credit">{{
            active === 0
              ? "Supplied project photography"
              : "Representative / historical reference imagery · Not an AGA project"
          }}</span>
          <div class="industry-caption">
            <h3>{{ industries[active]!.title }}</h3>
            <p>{{ industries[active]!.text }}</p>
            <p class="industry-uses">{{ industries[active]!.uses }}</p>
            <RouterLink class="text-link" :to="industries[active]!.route"
              >Explore the relevant service</RouterLink
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
