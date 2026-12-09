<script setup lang="ts">
import type { Service } from "../data/services";
import { details } from "../data/serviceDetails";
withDefaults(
  defineProps<{
    service: Service;
    variant?: "aerial" | "construction" | "monitoring";
  }>(),
  { variant: "aerial" },
);
</script>
<template>
  <section
    id="capabilities"
    class="section service-dossier"
    :class="'dossier-' + variant"
  >
    <div class="wrap">
      <div class="dossier-intro">
        <div>
          <p class="eyebrow">{{ details[service.slug]!.audience }}</p>
          <h2>{{ details[service.slug]!.introTitle }}</h2>
        </div>
        <div>
          <p class="lead">{{ details[service.slug]!.summary }}</p>
          <p>{{ details[service.slug]!.purpose }}</p>
        </div>
      </div>
      <div class="dossier-applications">
        <p class="eyebrow">Applications / Explore the scope</p>
        <div class="editorial-accordion">
          <details v-for="(item, i) in service.applications" :key="item.title">
            <summary>
              <span class="accordion-index">0{{ i + 1 }}</span>
              <h3>{{ item.title }}</h3>
              <span class="accordion-symbol" aria-hidden="true">+</span>
            </summary>
            <p>{{ item.text }}</p>
          </details>
        </div>
      </div>
      <div class="dossier-scope">
        <div>
          <p class="eyebrow">A considered service</p>
          <h3>{{ service.benefit }}</h3>
        </div>
        <div>
          <details
            v-for="item in details[service.slug]!.scope"
            :key="item.title"
          >
            <summary>{{ item.title }}<span aria-hidden="true">+</span></summary>
            <p>{{ item.text }}</p>
          </details>
        </div>
      </div>
      <ul class="dossier-benefits">
        <li v-for="benefit in service.benefits" :key="benefit">
          {{ benefit }}
        </li>
      </ul>
    </div>
  </section>
</template>
