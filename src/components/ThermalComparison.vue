<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";
const scene = ref<"bin-centre" | "water">("bin-centre");
const view = ref("Both views");
const folder = "images/pest-monitoring/thermal/";
const images = () =>
  scene.value === "bin-centre"
    ? ["thermal-rodent-bin-centre.webp", "visual-rodent-bin-centre.webp"]
    : ["thermal-stagnant-water.webp", "visual-stagnant-water.webp"];
</script>
<template>
  <section id="technology" class="section thermal-technology">
    <div class="wrap">
      <div class="thermal-section-heading">
        <div>
          <p class="eyebrow">Beyond conventional visual inspection</p>
          <h2>Thermal imaging reveals<br />temperature differences.</h2>
        </div>
        <div>
          <p>
            Thermal cameras detect infrared radiation and represent apparent
            surface temperature differences as thermograms. Visible-light images
            provide context for professional interpretation.
          </p>
          <p>
            Environment, target visibility, viewing distance and sensor
            capability all affect what an image can establish.
          </p>
        </div>
      </div>
      <div class="comparison-options">
        <label
          >Reference scene<select v-model="scene">
            <option value="bin-centre">Waste collection area</option>
            <option value="water">Potential water accumulation</option>
          </select></label
        >
        <div role="group" aria-label="Image view">
          <button
            v-for="option in ['Both views', 'Thermal', 'Visible light']"
            :key="option"
            :aria-pressed="view === option"
            @click="view = option"
          >
            {{ option }}
          </button>
        </div>
      </div>
      <div
        class="genuine-pair"
        :class="{ 'single-view': view !== 'Both views' }"
      >
        <figure v-if="view !== 'Visible light'">
          <AssetImage
            :src="folder + images()[0]"
            alt="Thermal view extracted from the historical matched reference panel"
          />
          <figcaption>Thermal image</figcaption>
        </figure>
        <figure v-if="view !== 'Thermal'">
          <AssetImage
            :src="folder + images()[1]"
            alt="Visible-light context from the same historical reference panel"
          />
          <figcaption>Visible-light context</figcaption>
        </figure>
      </div>
      <p class="caption">
        Genuine paired source panels, displayed side by side rather than as a
        pixel-aligned overlay. Original annotations remain intact. Historical
        reference imagery · Not an AGA project.
      </p>
    </div>
  </section>
</template>
