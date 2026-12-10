<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useRoute } from "vue-router";
import { Menu, X, ChevronDown } from "@lucide/vue";
import { company, corporateLinks, asset } from "../data/company";
import { services } from "../data/services";
import AssetImage from "./AssetImage.vue";
const route = useRoute();
const mobile = ref(false),
  dropdown = ref(false),
  scrolled = ref(false);
const menuButton = ref<HTMLButtonElement>(),
  serviceButton = ref<HTMLButtonElement>();
function close() {
  mobile.value = false;
  dropdown.value = false;
}
function scroll() {
  scrolled.value = window.scrollY > 20;
}
function blur(event: FocusEvent) {
  if (
    !(event.currentTarget as HTMLElement).contains(
      event.relatedTarget as Node | null,
    )
  )
    dropdown.value = false;
}
function escape(event: KeyboardEvent) {
  if (event.key === "Escape" && (mobile.value || dropdown.value)) {
    const wasMobile = mobile.value;
    close();
    nextTick(() =>
      (wasMobile ? menuButton.value : serviceButton.value)?.focus(),
    );
  }
}
watch(() => route.fullPath, close);
watch(mobile, (value) => document.body.classList.toggle("menu-open", value));
onMounted(() => {
  scroll();
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("keydown", escape);
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", scroll);
  window.removeEventListener("keydown", escape);
  document.body.classList.remove("menu-open");
});
</script>
<template>
  <RouterLink class="skip-link" :to="{ path: route.path, hash: '#main' }"
    >Skip to content</RouterLink
  >
  <header
    class="site-header atelier-header"
    :class="{ solid: scrolled, 'menu-expanded': mobile || dropdown }"
  >
    <div class="nav-inner wrap">
      <RouterLink
        class="brand"
        to="/"
        aria-label="Apollo Global Academy drone services home"
        @click="close"
        ><img
          :src="asset('images/branding/aga-logo.png')"
          alt="Apollo Global Academy"
          width="210"
          height="47"
      /></RouterLink>
      <span class="brand-division">DRONE SERVICES<br />SINGAPORE</span>
      <button
        ref="menuButton"
        class="menu-toggle"
        :aria-expanded="mobile"
        aria-controls="primary-nav"
        :aria-label="mobile ? 'Close navigation' : 'Open navigation'"
        @click="mobile = !mobile"
      >
        <X v-if="mobile" :size="25" /><Menu v-else :size="25" />
      </button>
      <nav
        id="primary-nav"
        class="primary-nav"
        :class="{ open: mobile }"
        aria-label="Main navigation"
      >
        <a
          v-for="link in corporateLinks.slice(0, 2)"
          :key="link.label"
          :href="link.href"
          >{{ link.label }}</a
        >
        <div class="nav-dropdown" @focusout="blur">
          <button
            ref="serviceButton"
            class="dropdown-toggle"
            :aria-expanded="dropdown"
            aria-controls="services-nav"
            @click="dropdown = !dropdown"
          >
            Drone Services<ChevronDown
              :size="14"
              :class="{ rotated: dropdown }"
            />
          </button>
          <div v-if="dropdown" id="services-nav" class="mega-menu">
            <div class="wrap mega-layout">
              <div class="mega-intro">
                <p class="eyebrow">Discover a different perspective</p>
                <h2>Three ways<br />to see more.</h2>
                <RouterLink to="/" class="text-link"
                  >All drone services</RouterLink
                >
              </div>
              <RouterLink
                v-for="(service, i) in services"
                :key="service.slug"
                class="mega-service"
                :to="'/' + service.slug"
                ><AssetImage :src="service.image" :alt="service.alt" /><span
                  class="mega-index"
                  >0{{ i + 1 }} / {{ service.shortTitle }}</span
                >
                <h3>{{ service.title }}</h3>
                <p>{{ service.benefit }}</p></RouterLink
              >
            </div>
            <div class="wrap mega-foot">
              <span
                >Project photography / Illustrations / Historical
                references</span
              ><a :href="company.contact">Discuss your requirements</a>
            </div>
          </div>
        </div>
        <a
          v-for="link in corporateLinks.slice(2)"
          :key="link.label"
          :href="link.href"
          >{{ link.label }}</a
        >
        <a class="nav-contact" :href="company.contact">Discuss Your Project</a>
      </nav>
    </div>
  </header>
  <button
    v-if="dropdown && !mobile"
    class="dropdown-dismiss"
    tabindex="-1"
    aria-label="Close service navigation"
    @click="dropdown = false"
  ></button>
</template>
