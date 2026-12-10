<script setup lang="ts">
import { ref, nextTick, onBeforeUnmount } from "vue";
import { X, ChevronLeft, ChevronRight, Expand } from "@lucide/vue";
import AssetImage from "./AssetImage.vue";
const items = [
  {
    src: "images/aerial/architecture.webp",
    title: "Architecture",
    alt: "AI-generated Singapore waterfront architecture",
  },
  {
    src: "images/aerial/residential-architecture.webp",
    title: "Commercial property",
    alt: "Representative residential architecture photograph by Alex Qian / Pexels",
  },
  {
    src: "images/aerial/urban-landscape.webp",
    title: "Urban landscapes",
    alt: "Representative Singapore urban panorama by Ravish Maqsood / Pexels",
  },
  {
    src: "images/aerial/infrastructure.webp",
    title: "Infrastructure",
    alt: "Representative Singapore bridge photograph by Hiroyuki Nakamaru / Pexels",
  },
  {
    src: "images/construction/site.webp",
    title: "Construction",
    alt: "AI-generated illustrative construction site",
  },
  {
    src: "images/home/drone-hero.webp",
    title: "Cinematic aerial imaging",
    alt: "AI-generated illustrative drone and skyline",
  },
];
const dialog = ref<HTMLDialogElement>(),
  selected = ref(0);
let opener: HTMLElement | null = null;
async function open(index: number, event: MouseEvent) {
  selected.value = index;
  opener = event.currentTarget as HTMLElement;
  await nextTick();
  dialog.value?.showModal();
  document.body.classList.add("lightbox-open");
}
function closed() {
  document.body.classList.remove("lightbox-open");
  opener?.focus();
}
function close() {
  dialog.value?.close();
}
function move(direction: number) {
  selected.value = (selected.value + direction + items.length) % items.length;
}
function keys(event: KeyboardEvent) {
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
}
onBeforeUnmount(() => {
  dialog.value?.close();
  document.body.classList.remove("lightbox-open");
});
</script>
<template>
  <div class="gallery-grid">
    <button
      v-for="(item, i) in items"
      :key="item.src"
      class="gallery-item"
      :aria-label="'Enlarge ' + item.title"
      @click="open(i, $event)"
    >
      <AssetImage :src="item.src" :alt="item.alt" /><span
        >{{ item.title }} <Expand :size="18"
      /></span>
    </button>
  </div>
  <p class="caption">
    Representative photographs: Alex Qian, Ravish Maqsood and Hiroyuki Nakamaru
    / Pexels. Architecture, construction and drone scenes are AI-generated
    illustrations. No image is presented as an AGA project.
  </p>
  <dialog
    ref="dialog"
    class="lightbox"
    aria-label="Aerial image gallery"
    @close="closed"
    @keydown="keys"
    @click="
      (event) => {
        if (event.target === dialog) close();
      }
    "
  >
    <div class="lightbox-inner">
      <button
        class="lightbox-close icon-button"
        aria-label="Close image gallery"
        autofocus
        @click="close"
      >
        <X /></button
      ><AssetImage
        :src="items[selected]!.src"
        :alt="items[selected]!.alt"
        eager
      />
      <div class="lightbox-controls">
        <button
          class="icon-button"
          aria-label="Previous image"
          @click="move(-1)"
        >
          <ChevronLeft />
        </button>
        <p>
          {{ items[selected]!.title
          }}<small
            >Representative / illustrative image · {{ selected + 1 }} of
            {{ items.length }}</small
          >
        </p>
        <button class="icon-button" aria-label="Next image" @click="move(1)">
          <ChevronRight />
        </button>
      </div>
    </div>
  </dialog>
</template>
