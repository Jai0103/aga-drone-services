<script setup lang="ts">
import {
  MessagesSquare,
  Route,
  ShieldCheck,
  Drone,
  FolderCheck,
} from "@lucide/vue";
import { approach } from "../data/services";
const icons = [MessagesSquare, Route, ShieldCheck, Drone, FolderCheck];
</script>
<template>
  <section id="process" class="section approach-section">
    <div class="wrap">
      <div class="split-heading" data-reveal>
        <div>
          <p class="eyebrow">From brief to handover</p>
          <h2>A clear process.<br /><span>A useful perspective.</span></h2>
        </div>
        <p>
          Each step connects your requirements to an achievable capture plan and
          an agreed set of outputs.
        </p>
      </div>
      <ol class="approach-grid">
        <li v-for="(step, i) in approach" :key="step.title" data-reveal>
          <div class="process-icon">
            <component :is="icons[i]" :size="26" :stroke-width="1.3" />
          </div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
      <div class="process-note">
        <ShieldCheck :size="21" />
        <p>
          Every operation is subject to site suitability, weather, airspace
          restrictions and applicable permissions. Training organisation
          approval does not itself authorise every commercial flight.
        </p>
      </div>
    </div>
  </section>
</template>
