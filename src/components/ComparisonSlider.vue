<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";
import { constructionVisits } from "../data/construction";
const earlier = ref(0),
  later = ref(3);
</script>
<template>
  <div class="project-comparison-controls">
    <label
      >First visit<select v-model.number="earlier">
        <option
          v-for="(visit, i) in constructionVisits"
          :key="visit.date"
          :value="i"
        >
          {{ visit.period }}
        </option>
      </select></label
    >
    <label
      >Second visit<select v-model.number="later">
        <option
          v-for="(visit, i) in constructionVisits"
          :key="visit.date"
          :value="i"
        >
          {{ visit.period }}
        </option>
      </select></label
    >
  </div>
  <div class="project-comparison-pair">
    <figure v-for="(index, panel) in [earlier, later]" :key="panel">
      <AssetImage
        :src="constructionVisits[index]!.image"
        :alt="
          constructionVisits[index]!.title +
          ' — ' +
          constructionVisits[index]!.period
        "
      />
      <figcaption>
        <time :datetime="constructionVisits[index]!.date">{{
          constructionVisits[index]!.period
        }}</time
        ><span>{{ constructionVisits[index]!.title }}</span>
      </figcaption>
    </figure>
  </div>
  <p class="caption">
    Real photographs of the same development, supplied for this website.
    Viewpoint and framing vary between visits; the images are shown separately
    and are not a survey-aligned overlay. Selected monthly records are shown;
    exact capture dates are not asserted.
  </p>
</template>
