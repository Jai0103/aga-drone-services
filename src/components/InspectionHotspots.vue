<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";
const observations = [
  {
    label: "A",
    title: "Roof drainage",
    x: 26,
    y: 65,
    position: "25% 67%",
    text: "A drainage feature and nearby surface are visible in this illustrative image. A monitoring brief can identify this area for closer professional review.",
    question:
      "Does this location require a physical inspection for water accumulation or drainage condition?",
    limit:
      "The image cannot establish water depth, duration, mosquito breeding or the condition inside the drain.",
  },
  {
    label: "B",
    title: "Gutter line",
    x: 62,
    y: 80,
    position: "62% 83%",
    text: "A selected external gutter line provides an example of an area that can be referenced in an annotated visual record.",
    question:
      "Is the visible section sufficiently clear, or is another inspection method needed?",
    limit:
      "Covered, shaded or obstructed sections may remain unseen. Aerial imagery does not confirm that a gutter is clear internally.",
  },
  {
    label: "C",
    title: "Rooftop equipment area",
    x: 68,
    y: 27,
    position: "69% 27%",
    text: "Equipment and adjacent roof surfaces can be documented to help facilities teams locate areas for review.",
    question:
      "Which visible external areas should be included in the next facilities inspection?",
    limit:
      "This is an illustrative observation, not a defect report, equipment assessment or pest diagnosis.",
  },
];
const active = ref(0);
</script>
<template>
  <section class="section observation-experience">
    <div class="wrap">
      <div class="chapter-heading">
        <p class="eyebrow">Visual observation / Illustrative example</p>
        <h2>Look closer.<br />Then decide the next step.</h2>
        <p>
          Select a marked area to explore how an observation can be documented.
          These are example review locations, not confirmed findings.
        </p>
      </div>
      <div class="observation-layout">
        <div class="hotspot-scene">
          <AssetImage
            src="images/pest-monitoring/rooftop.webp"
            alt="AI-generated commercial rooftop with three example observation locations"
          /><button
            v-for="(point, i) in observations"
            :key="point.label"
            class="inspection-point"
            :class="{ selected: active === i }"
            :style="{ left: point.x + '%', top: point.y + '%' }"
            :aria-label="'Review ' + point.title"
            :aria-pressed="active === i"
            aria-controls="observation-detail"
            @click="active = i"
          >
            {{ point.label }}</button
          ><span class="image-credit"
            >Illustrative scene · No automated detection</span
          >
        </div>
        <aside id="observation-detail" class="observation-detail">
          <div class="detail-zoom">
            <AssetImage
              src="images/pest-monitoring/rooftop.webp"
              :alt="'Illustrative detail: ' + observations[active]!.title"
              :style="{ '--zoom-position': observations[active]!.position }"
            /><span
              >Illustrative detail / {{ observations[active]!.label }}</span
            >
          </div>
          <div class="observation-copy" aria-live="polite">
            <p class="eyebrow">Selected review area</p>
            <h3>{{ observations[active]!.title }}</h3>
            <p>{{ observations[active]!.text }}</p>
            <dl>
              <dt>Question for the professional team</dt>
              <dd>{{ observations[active]!.question }}</dd>
              <dt>What this image cannot establish</dt>
              <dd>{{ observations[active]!.limit }}</dd>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
