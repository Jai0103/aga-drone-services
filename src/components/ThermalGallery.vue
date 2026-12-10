<script setup lang="ts">
import { computed, ref, nextTick, onBeforeUnmount } from "vue";
import { X, ChevronLeft, ChevronRight, Expand } from "@lucide/vue";
import AssetImage from "./AssetImage.vue";
import { thermalExamples } from "../data/thermal";
const category = ref("All references");
const categories = [
  "All references",
  ...new Set(thermalExamples.map((i) => i.category)),
];
const visible = computed(() =>
  thermalExamples.filter(
    (i) => category.value === "All references" || i.category === category.value,
  ),
);
const selected = ref(0),
  zoom = ref(false),
  dialog = ref<HTMLDialogElement>();
let opener: HTMLElement | null = null;
async function open(index: number, event: MouseEvent) {
  selected.value = index;
  zoom.value = false;
  opener = event.currentTarget as HTMLElement;
  await nextTick();
  dialog.value?.showModal();
  document.body.classList.add("lightbox-open");
}
function close() {
  dialog.value?.close();
}
function closed() {
  document.body.classList.remove("lightbox-open");
  opener?.focus();
}
function move(d: number) {
  selected.value =
    (selected.value + d + visible.value.length) % visible.value.length;
  zoom.value = false;
}
function keys(e: KeyboardEvent) {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    move(-1);
  }
  if (e.key === "ArrowRight") {
    e.preventDefault();
    move(1);
  }
}
onBeforeUnmount(() => {
  dialog.value?.close();
  document.body.classList.remove("lightbox-open");
});
</script>
<template>
  <section id="references" class="section thermal-gallery">
    <div class="wrap">
      <div class="thermal-section-heading">
        <div>
          <p class="eyebrow">Approved historical references</p>
          <h2>From heat signature<br />to inspection priority.</h2>
        </div>
        <p>
          Explore genuine inspection imagery and the follow-up considerations it
          can support. These historical references are not AGA projects or
          current findings.
        </p>
      </div>
      <div
        class="reference-filters"
        role="group"
        aria-label="Filter thermal references"
      >
        <button
          v-for="item in categories"
          :key="item"
          :aria-pressed="category === item"
          @click="category = item"
        >
          {{ item }}
        </button>
      </div>
      <div class="thermal-reference-grid">
        <button
          v-for="(item, i) in visible"
          :key="item.title"
          class="reference-tile"
          :aria-label="'Enlarge ' + item.title"
          @click="open(i, $event)"
        >
          <AssetImage
            :src="item.image"
            :alt="item.title + ' — approved historical inspection reference'"
          /><span>{{ item.category }} <Expand :size="16" /></span>
          <h3>{{ item.title }}</h3>
        </button>
      </div>
      <p class="caption">
        Original thermal palettes and source observation markings are preserved.
        No automated detection or live analysis is shown. Some source images
        have limited resolution.
      </p>
    </div>
  </section>
  <dialog
    ref="dialog"
    class="thermal-lightbox"
    aria-label="Thermal inspection reference gallery"
    @close="closed"
    @keydown="keys"
    @click="
      (e) => {
        if (e.target === dialog) close();
      }
    "
  >
    <div class="thermal-lightbox-inner" v-if="visible[selected]">
      <button
        class="icon-button thermal-close"
        aria-label="Close thermal gallery"
        autofocus
        @click="close"
      >
        <X />
      </button>
      <div class="technical-image-view" :class="{ zoomed: zoom }">
        <AssetImage
          :src="visible[selected]!.image"
          :alt="visible[selected]!.title + ' — historical reference'"
          eager
        />
      </div>
      <div class="technical-image-controls">
        <button
          class="icon-button"
          aria-label="Previous thermal reference"
          @click="move(-1)"
        >
          <ChevronLeft /></button
        ><button class="text-link" :aria-pressed="zoom" @click="zoom = !zoom">
          {{ zoom ? "Fit complete image" : "Enlarge image detail" }}</button
        ><span>{{ selected + 1 }} / {{ visible.length }}</span
        ><button
          class="icon-button"
          aria-label="Next thermal reference"
          @click="move(1)"
        >
          <ChevronRight />
        </button>
      </div>
      <div class="reference-description">
        <p class="eyebrow">Historical reference · Not an AGA project</p>
        <h3>{{ visible[selected]!.title }}</h3>
        <p>{{ visible[selected]!.text }}</p>
        <strong>Follow-up consideration</strong>
        <p>{{ visible[selected]!.follow }}</p>
      </div>
    </div>
  </dialog>
</template>
