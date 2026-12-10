<script setup lang="ts">
import { ref, nextTick, onBeforeUnmount } from "vue";
import { X, ChevronLeft, ChevronRight, Expand } from "@lucide/vue";
import AssetImage from "./AssetImage.vue";
import { constructionVisits as stages } from "../data/construction";
const active = ref(0),
  selected = ref(0),
  dialog = ref<HTMLDialogElement>();
let opener: HTMLElement | null = null;
function select(index: number, focus = false) {
  active.value = index;
  if (focus) document.getElementById("milestone-" + index)?.focus();
}
function keys(e: KeyboardEvent, index: number) {
  let next = index;
  if (e.key === "ArrowRight") next = (index + 1) % stages.length;
  else if (e.key === "ArrowLeft")
    next = (index + stages.length - 1) % stages.length;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = stages.length - 1;
  else return;
  e.preventDefault();
  select(next, true);
}
async function open(e: MouseEvent) {
  opener = e.currentTarget as HTMLElement;
  selected.value = active.value;
  await nextTick();
  dialog.value?.showModal();
  document.body.classList.add("lightbox-open");
}
function move(d: number) {
  selected.value = (selected.value + d + stages.length) % stages.length;
}
function closed() {
  document.body.classList.remove("lightbox-open");
  opener?.focus();
}
function modalKeys(e: KeyboardEvent) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    move(e.key === "ArrowLeft" ? -1 : 1);
  }
}
onBeforeUnmount(() => {
  dialog.value?.close();
  document.body.classList.remove("lightbox-open");
});
</script>
<template>
  <div
    class="timeline-tabs actual-project-tabs"
    role="tablist"
    aria-label="Dated construction project photographs"
  >
    <button
      v-for="(stage, i) in stages"
      :id="'milestone-' + i"
      :key="stage.date"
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
    class="timeline-panel actual-project-panel"
    role="tabpanel"
    :aria-labelledby="'milestone-' + active"
    tabindex="0"
  >
    <button
      class="project-enlarge"
      :aria-label="'Enlarge ' + stages[active]!.period + ' project photograph'"
      @click="open"
    >
      <AssetImage
        :src="stages[active]!.image"
        :alt="
          stages[active]!.title +
          ' — supplied project photograph, ' +
          stages[active]!.period
        "
      /><span><Expand :size="16" />Enlarge photograph</span>
    </button>
    <div>
      <p class="eyebrow">
        <time :datetime="stages[active]!.date">{{
          stages[active]!.period
        }}</time>
      </p>
      <h3>{{ stages[active]!.title }}</h3>
      <p>{{ stages[active]!.text }}</p>
      <p class="caption">
        Supplied project photography. Selected visits from the same development;
        these four images do not document every stage or establish technical
        compliance.
      </p>
    </div>
  </div>
  <dialog
    ref="dialog"
    class="project-photo-dialog"
    aria-labelledby="project-photo-title"
    @close="closed"
    @keydown="modalKeys"
  >
    <div class="project-dialog-top">
      <h2 id="project-photo-title">
        {{ stages[selected]!.period }} · {{ stages[selected]!.title }}
      </h2>
      <button aria-label="Close project photograph" @click="dialog?.close()">
        <X :size="24" />
      </button>
    </div>
    <AssetImage
      :src="stages[selected]!.image"
      :alt="stages[selected]!.title + ' — ' + stages[selected]!.period"
      eager
    />
    <div class="project-dialog-bottom">
      <button aria-label="Previous project photograph" @click="move(-1)">
        <ChevronLeft :size="20" />Previous</button
      ><span
        >{{ selected + 1 }} / {{ stages.length }} · Supplied project
        photography</span
      ><button aria-label="Next project photograph" @click="move(1)">
        Next<ChevronRight :size="20" />
      </button>
    </div>
  </dialog>
</template>
