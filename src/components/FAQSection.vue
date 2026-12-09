<script setup lang="ts">
import { Plus } from "@lucide/vue";
import type { FAQ } from "../data/serviceDetails";
defineProps<{ items: FAQ[]; title?: string }>();
</script>
<template>
  <section id="questions" class="section faq-section">
    <div class="wrap faq-layout">
      <div data-reveal>
        <p class="eyebrow">Good questions. Clear answers.</p>
        <h2>{{ title || "Before we\ntake flight." }}</h2>
        <p class="section-summary">
          A little clarity at the start makes the right service easier to
          define.
        </p>
      </div>
      <div class="faq-list">
        <details v-for="item in items" :key="item.question">
          <summary>
            {{ item.question }}<Plus :size="19" aria-hidden="true" />
          </summary>
          <div class="faq-answer">
            <p>{{ item.answer }}</p>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
