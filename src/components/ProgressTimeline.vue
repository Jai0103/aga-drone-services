<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";
const stages = [
  {
    title: "Site preparation",
    period: "Sample milestone A",
    text: "Establish a baseline record of site access, surroundings and the agreed capture area.",
    image: "images/construction/site.webp",
  },
  {
    title: "Structural works",
    period: "Sample milestone B",
    text: "Record the developing structure from agreed viewpoints for stakeholder updates.",
    image: "images/construction/site.webp",
  },
  {
    title: "Building envelope",
    period: "Sample milestone C",
    text: "Document the external form as façade and roof works progress.",
    image: "images/construction/stage-later.webp",
  },
  {
    title: "Completion review",
    period: "Sample milestone D",
    text: "Create a final aerial record and organise the agreed project media for handover.",
    image: "images/construction/stage-later.webp",
  },
];
const active = ref(0);
function select(index: number, focus = false) {
  active.value = index;
  if (focus) document.getElementById("milestone-" + index)?.focus();
}
function keys(event: KeyboardEvent, index: number) {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    select((index + 1) % stages.length, true);
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    select((index + stages.length - 1) % stages.length, true);
  }
  if (event.key === "Home") {
    event.preventDefault();
    select(0, true);
  }
  if (event.key === "End") {
    event.preventDefault();
    select(stages.length - 1, true);
  }
}
</script>
<template>
  <div
    class="timeline-tabs"
    role="tablist"
    aria-label="Illustrative construction milestones"
  >
    <button
      v-for="(stage, i) in stages"
      :id="'milestone-' + i"
      :key="stage.title"
      role="tab"
      :aria-selected="active === i"
      aria-controls="milestone-panel"
      :tabindex="active === i ? 0 : -1"
      @click="select(i)"
      @keydown="keys($event, i)"
    >
      <span>{{ stage.period }}</span
      >{{ stage.title }}
    </button>
  </div>
  <div
    id="milestone-panel"
    class="timeline-panel"
    role="tabpanel"
    :aria-labelledby="'milestone-' + active"
    tabindex="0"
  >
    <AssetImage
      :src="stages[active]!.image"
      :alt="stages[active]!.title + ' — illustrative scene'"
    />
    <div>
      <p class="eyebrow">Illustrative workflow</p>
      <h3>{{ stages[active]!.title }}</h3>
      <p>{{ stages[active]!.text }}</p>
      <p class="caption">
        Sample milestones only. No actual dates, client or completed project are
        represented. Images are reused to demonstrate the timeline.
      </p>
    </div>
  </div>
</template>
