<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { Camera, Building2, ScanEye, Check } from "@lucide/vue";
import { services } from "../data/services";
import { details } from "../data/serviceDetails";
import AssetImage from "./AssetImage.vue";
const active = ref(0);
const horizontal = ref(false);
let media: MediaQueryList | undefined;
function updateOrientation() {
  horizontal.value = media?.matches || false;
}
onMounted(() => {
  media = window.matchMedia("(min-width:375px) and (max-width:767px)");
  updateOrientation();
  media.addEventListener("change", updateOrientation);
});
onBeforeUnmount(() => media?.removeEventListener("change", updateOrientation));
const icons = [Camera, Building2, ScanEye];
function activate(index: number, focus = false) {
  active.value = index;
  if (focus) document.getElementById("explore-" + index)?.focus();
}
function keys(event: KeyboardEvent, index: number) {
  let next = index;
  if (event.key === "ArrowDown" || event.key === "ArrowRight")
    next = (index + 1) % 3;
  else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
    next = (index + 2) % 3;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = 2;
  else return;
  event.preventDefault();
  activate(next, true);
}
</script>
<template>
  <div class="service-explorer">
    <div
      class="explorer-tabs"
      role="tablist"
      aria-label="Choose a drone service"
      :aria-orientation="horizontal ? 'horizontal' : 'vertical'"
    >
      <button
        v-for="(s, i) in services"
        :id="'explore-' + i"
        :key="s.slug"
        role="tab"
        :aria-selected="active === i"
        :tabindex="active === i ? 0 : -1"
        aria-controls="explorer-panel"
        @click="activate(i)"
        @keydown="keys($event, i)"
      >
        <component :is="icons[i]" :size="25" :stroke-width="1.4" /><span
          ><strong>{{ s.shortTitle }}</strong
          ><small>{{ details[s.slug]!.tags.join(" · ") }}</small></span
        ><span class="tab-indicator" aria-hidden="true"></span>
      </button>
      <p class="explorer-note">
        Select a service to explore its purpose, applications and deliverables.
      </p>
    </div>
    <div
      id="explorer-panel"
      class="explorer-panel"
      role="tabpanel"
      :aria-labelledby="'explore-' + active"
      tabindex="0"
    >
      <AssetImage
        :key="services[active]!.slug"
        :src="services[active]!.image"
        :alt="services[active]!.alt"
      />
      <div class="explorer-image-label">AI-generated illustration</div>
      <div class="explorer-copy">
        <p class="eyebrow">{{ services[active]!.shortTitle }}</p>
        <h3>{{ services[active]!.benefit }}</h3>
        <p>{{ services[active]!.description }}</p>
        <div class="explorer-tags">
          <span v-for="tag in details[services[active]!.slug]!.tags" :key="tag"
            ><Check :size="14" />{{ tag }}</span
          >
        </div>
        <RouterLink
          class="button button-white"
          :to="'/' + services[active]!.slug"
          >Explore this service</RouterLink
        >
      </div>
    </div>
  </div>
</template>
