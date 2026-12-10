<script setup lang="ts">
import { ref } from "vue";
import { services } from "../data/services";
import { details } from "../data/serviceDetails";
import AssetImage from "./AssetImage.vue";
const active = ref(0);
function select(index: number, focus = false) {
  active.value = index;
  if (focus) document.getElementById("signature-" + index)?.focus();
}
function keys(event: KeyboardEvent, index: number) {
  let next = index;
  if (event.key === "ArrowRight" || event.key === "ArrowDown")
    next = (index + 1) % 3;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
    next = (index + 2) % 3;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = 2;
  else return;
  event.preventDefault();
  select(next, true);
}
</script>
<template>
  <div class="signature-showcase">
    <div
      class="signature-tabs"
      role="tablist"
      aria-label="Signature drone services"
    >
      <button
        v-for="(s, i) in services"
        :id="'signature-' + i"
        :key="s.slug"
        role="tab"
        :aria-selected="active === i"
        :tabindex="active === i ? 0 : -1"
        aria-controls="signature-panel"
        @click="select(i)"
        @keydown="keys($event, i)"
      >
        <span>0{{ i + 1 }}</span
        ><strong>{{ s.shortTitle }}</strong>
      </button>
    </div>
    <div
      id="signature-panel"
      class="signature-panel"
      role="tabpanel"
      :aria-labelledby="'signature-' + active"
      tabindex="0"
    >
      <div class="signature-picture">
        <Transition name="image-crossfade" mode="out-in"
          ><AssetImage
            :key="services[active]!.slug"
            :src="services[active]!.image"
            :alt="services[active]!.alt" /></Transition
        ><span class="signature-photo-label"
          >{{
            active === 2
              ? "Historical inspection reference · Not an AGA project"
              : active === 1
                ? "Supplied project photography"
                : "Illustrative scene"
          }}
          / {{ details[services[active]!.slug]!.tags.join(" · ") }}</span
        >
      </div>
      <div class="signature-editorial">
        <p class="eyebrow">0{{ active + 1 }} / Signature service</p>
        <h3>{{ services[active]!.title }}</h3>
        <div>
          <p>{{ services[active]!.description }}</p>
          <p class="signature-value">{{ services[active]!.benefit }}</p>
          <RouterLink class="text-link" :to="'/' + services[active]!.slug">{{
            [
              "Explore Aerial Imaging",
              "Explore Construction Monitoring",
              "Explore Thermal Monitoring",
            ][active]
          }}</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
