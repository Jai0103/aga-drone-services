<script setup lang="ts">
import { ref } from "vue";
import { ChevronsLeftRight } from "@lucide/vue";
import AssetImage from "./AssetImage.vue";
const position = ref(50);
</script>
<template>
  <figure class="comparison-figure">
    <div class="comparison">
      <AssetImage
        class="comparison-base"
        src="images/construction/stage-later.webp"
        alt="Illustrative later construction stage"
      />
      <div
        class="comparison-overlay"
        :style="{ clipPath: `inset(0 ${100 - position}% 0 0)` }"
      >
        <AssetImage
          src="images/construction/site.webp"
          alt="Illustrative earlier construction stage"
        />
      </div>
      <span class="compare-label before">Earlier stage · illustration</span
      ><span class="compare-label after">Later stage · illustration</span>
      <div class="comparison-line" :style="{ left: position + '%' }">
        <span><ChevronsLeftRight :size="22" /></span>
      </div>
      <input
        v-model.number="position"
        class="comparison-input"
        type="range"
        min="0"
        max="100"
        aria-label="Compare illustrative construction stages"
        :aria-valuetext="`${position}% earlier stage visible`"
      />
    </div>
    <figcaption class="caption">
      Drag across the image, or use the arrow keys after focusing the slider.
      AI-generated sample stages demonstrate the interaction; they are not a
      measured comparison or an AGA project.
    </figcaption>
  </figure>
</template>
