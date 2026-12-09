<script setup lang="ts">
import {
  Camera,
  Focus,
  Building2,
  Layers3,
  ScanEye,
  Droplets,
  Check,
} from "@lucide/vue";
import type { Service } from "../data/services";
import { details } from "../data/serviceDetails";
defineProps<{ service: Service }>();
const applicationIcons = [Camera, Focus, Building2, Layers3];
const monitoringIcons = [ScanEye, Droplets, Focus, Layers3];
</script>
<template>
  <section id="capabilities" class="section service-introduction">
    <div class="wrap">
      <div class="service-intro-layout" data-reveal>
        <div>
          <p class="eyebrow">{{ details[service.slug]!.audience }}</p>
          <h2>{{ details[service.slug]!.introTitle }}</h2>
        </div>
        <div>
          <p class="lead">{{ details[service.slug]!.summary }}</p>
          <p>{{ details[service.slug]!.purpose }}</p>
        </div>
      </div>
      <div class="application-heading">
        <p class="eyebrow">Where this service works</p>
        <p>Practical applications, shaped around your site.</p>
      </div>
      <div class="application-grid">
        <article
          v-for="(item, i) in service.applications"
          :key="item.title"
          data-reveal
        >
          <component
            :is="
              service.slug === 'pest-monitoring'
                ? monitoringIcons[i]
                : applicationIcons[i]
            "
            :size="30"
            :stroke-width="1.35"
          />
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
  <section class="section scope-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">A service with a clear purpose</p>
          <h2>{{ service.benefit }}</h2>
        </div>
        <p>
          Useful capture starts with considered scope. These are the decisions
          we work through with your team.
        </p>
      </div>
      <div class="scope-columns">
        <article
          v-for="item in details[service.slug]!.scope"
          :key="item.title"
          data-reveal
        >
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
      <ul class="service-benefit-strip">
        <li v-for="benefit in service.benefits" :key="benefit">
          <Check :size="18" /><span>{{ benefit }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
