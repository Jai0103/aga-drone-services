<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { useRoute } from "vue-router";
import { Menu, X, ChevronDown } from "@lucide/vue";
import { company, corporateLinks, asset } from "../data/company";
import { services } from "../data/services";
const route = useRoute();
const mobile = ref(false),
  dropdown = ref(false),
  scrolled = ref(false);
const menuButton = ref<HTMLButtonElement>(),
  serviceButton = ref<HTMLButtonElement>();
function scroll() {
  scrolled.value = window.scrollY > 30;
}
function close() {
  mobile.value = false;
  dropdown.value = false;
}
function dropdownBlur(event: FocusEvent) {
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
watch(mobile, (value) => {
  document.body.classList.toggle("menu-open", value);
});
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
    class="site-header"
    :class="{ solid: scrolled || mobile || route.name === 'not-found' }"
  >
    <div class="nav-inner wrap">
      <RouterLink
        to="/"
        class="brand"
        aria-label="Apollo Global Academy drone services home"
        @click="close"
        ><img
          :src="asset('images/branding/aga-logo.png')"
          alt="Apollo Global Academy"
          width="210"
          height="47"
      /></RouterLink>
      <button
        ref="menuButton"
        class="menu-toggle"
        :aria-expanded="mobile"
        aria-controls="primary-nav"
        :aria-label="mobile ? 'Close navigation' : 'Open navigation'"
        @click="mobile = !mobile"
      >
        <X v-if="mobile" :size="24" /><Menu v-else :size="24" />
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
        <div class="nav-dropdown" @focusout="dropdownBlur">
          <button
            ref="serviceButton"
            class="dropdown-toggle"
            :aria-expanded="dropdown"
            aria-controls="services-nav"
            @click="dropdown = !dropdown"
          >
            Drone Services
            <ChevronDown :size="15" :class="{ rotated: dropdown }" />
          </button>
          <div v-if="dropdown" id="services-nav" class="dropdown-panel">
            <RouterLink to="/">Drone Services Overview</RouterLink
            ><RouterLink
              v-for="service in services"
              :key="service.slug"
              :to="'/' + service.slug"
              >{{ service.title }}</RouterLink
            >
          </div>
        </div>
        <a
          v-for="link in corporateLinks.slice(2)"
          :key="link.label"
          :href="link.href"
          >{{ link.label }}</a
        >
        <a class="nav-contact" :href="company.contact">Contact Us</a>
      </nav>
    </div>
  </header>
  <button
    v-if="dropdown && !mobile"
    tabindex="-1"
    class="dropdown-dismiss"
    aria-label="Close service navigation"
    @click="dropdown = false"
  ></button>
</template>
