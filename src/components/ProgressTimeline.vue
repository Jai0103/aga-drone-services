<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";
const stages = [
  {
    title: "Site preparation",
    period: "Stage 1",
    text: "Establish the site baseline, access and agreed capture area.",
    image: "images/construction/stages/stage-1.svg",
  },
  {
    title: "Foundation works",
    period: "Stage 2",
    text: "Record excavation, piling and foundation development as applicable.",
    image: "images/construction/stages/stage-2.svg",
  },
  {
    title: "Structural development",
    period: "Stage 3",
    text: "Document the developing structural frame and major work areas.",
    image: "images/construction/stages/stage-3.svg",
  },
  {
    title: "Building envelope & fa\u00e7ade",
    period: "Stage 4",
    text: "Record roof, envelope and fa\u00e7ade progress.",
    image: "images/construction/stages/stage-4.svg",
  },
  {
    title: "External works",
    period: "Stage 5",
    text: "Document external services, access routes and landscaping.",
    image: "images/construction/stages/stage-5.svg",
  },
  {
    title: "Project completion",
    period: "Stage 6",
    text: "Capture the completed development and organise the agreed handover records.",
    image: "images/construction/stages/stage-6.svg",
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
      <span>{{ stage.period }}</span>{{ stage.title }}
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
        Illustrative stage diagrams, not an AGA project. Actual monitoring uses
        dated photographs of the same site and agreed viewpoints.
      </p>
    </div>
  </div>
</template>
