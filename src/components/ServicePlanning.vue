<script setup lang="ts">
import {
  ClipboardList,
  FolderOpen,
  FileImage,
  ShieldCheck,
  Check,
} from "@lucide/vue";
import type { Service } from "../data/services";
import { details } from "../data/serviceDetails";
defineProps<{ service: Service }>();
</script>
<template>
  <section id="deliverables" class="section handover-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">The handover matters</p>
          <h2>Useful outputs.<br />Ready for your team.</h2>
        </div>
        <p>
          A deliverable is more than a file. It needs the right coverage, a
          clear structure and an agreed purpose.
        </p>
      </div>
      <div class="handover-layout">
        <div class="handover-list">
          <article
            v-for="item in details[service.slug]!.handover"
            :key="item.name"
            data-reveal
          >
            <FileImage :size="26" :stroke-width="1.4" />
            <div>
              <span class="micro-label">{{ item.type }}</span>
              <h3>{{ item.name }}</h3>
              <p>{{ item.detail }}</p>
            </div>
          </article>
        </div>
        <aside
          class="file-preview"
          aria-label="Illustrative handover structure"
        >
          <div class="file-preview-head">
            <FolderOpen :size="22" /><span>YOUR PROJECT LIBRARY</span>
          </div>
          <div class="file-preview-body">
            <span class="micro-label">Illustrative organisation</span>
            <h3>Everything.<br />In the right place.</h3>
            <ul>
              <li><FolderOpen :size="17" />Agreed capture brief</li>
              <li><FolderOpen :size="17" />Selected visual records</li>
              <li><FolderOpen :size="17" />Edited outputs, if agreed</li>
              <li><FileImage :size="17" />Delivery notes & limitations</li>
            </ul>
            <p>
              Final folders, formats and naming conventions are agreed with your
              team.
            </p>
          </div>
          <div class="file-preview-foot">
            <ShieldCheck :size="17" />Clear scope. Traceable files.
          </div>
        </aside>
      </div>
      <div class="scope-boundary">
        <ShieldCheck :size="23" />
        <div>
          <strong>Understand the scope</strong>
          <p>{{ details[service.slug]!.boundary }}</p>
        </div>
      </div>
    </div>
  </section>
  <section class="section brief-section">
    <div class="wrap brief-layout">
      <div data-reveal>
        <ClipboardList :size="34" :stroke-width="1.3" />
        <p class="eyebrow">Start with a useful brief</p>
        <h2>What to share<br />with our team.</h2>
        <p class="section-summary">
          A few details help establish feasibility, priorities and the right
          deliverables before an operation is planned.
        </p>
      </div>
      <ul class="brief-list">
        <li v-for="item in details[service.slug]!.preparation" :key="item">
          <Check :size="20" /><span>{{ item }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
