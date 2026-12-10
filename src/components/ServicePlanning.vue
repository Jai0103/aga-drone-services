<script setup lang="ts">
import type { Service } from "../data/services";
import { details } from "../data/serviceDetails";
import AssetImage from "./AssetImage.vue";
defineProps<{ service: Service }>();
</script>
<template>
  <section id="deliverables" class="section editorial-handover">
    <div class="wrap">
      <div class="chapter-heading">
        <p class="eyebrow">From capture to handover</p>
        <h2>Useful outputs.<br />Considered in detail.</h2>
        <p>
          A deliverable is more than a file. It needs the right coverage, a
          clear structure and an agreed purpose.
        </p>
      </div>
      <div class="handover-editorial-grid">
        <div class="handover-records">
          <article
            v-for="(item, i) in details[service.slug]!.handover"
            :key="item.name"
          >
            <span class="handover-record-index"
              >0{{ i + 1 }} / {{ item.type }}</span
            >
            <h3>{{ item.name }}</h3>
            <p>{{ item.detail }}</p>
          </article>
          <div class="handover-original">
            <p class="eyebrow">Potential agreed deliverables</p>
            <ul>
              <li v-for="item in service.deliverables" :key="item">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
        <figure class="handover-visual">
          <AssetImage :src="service.image" :alt="service.alt" />
          <figcaption>
            {{
              service.slug === "construction-monitoring"
                ? "Supplied project photograph."
                : "Illustrative visual record."
            }}<br /><span
              >Final folders, formats and naming conventions are agreed with
              your team.</span
            >
          </figcaption>
        </figure>
      </div>
      <div class="editorial-scope-note">
        <strong>Understand the scope.</strong>
        <p>{{ details[service.slug]!.boundary }}</p>
      </div>
      <div class="preparation-editorial">
        <div>
          <p class="eyebrow">Before the first flight</p>
          <h3>Start with a useful brief.</h3>
          <p>
            A few details help establish feasibility, priorities and the right
            deliverables before an operation is planned.
          </p>
        </div>
        <ol>
          <li v-for="item in details[service.slug]!.preparation" :key="item">
            {{ item }}
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
