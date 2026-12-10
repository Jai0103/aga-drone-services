<script setup lang="ts">
import { ref } from "vue";
const visit = ref("Weekly");
const choices = [
  ["Weekly", "Regular visual updates aligned with frequent project reporting."],
  ["Fortnightly", "Consistent documentation at two-week intervals."],
  ["Monthly", "Broader progress updates and periodic project records."],
  [
    "Milestone-based",
    "Capture arranged around significant activities and project milestones.",
  ],
];
</script>
<template>
  <section class="section construction-delivery">
    <div class="wrap">
      <div class="thermal-section-heading">
        <div>
          <p class="eyebrow">Recurring monitoring arrangements</p>
          <h2>A reporting rhythm<br />that fits the programme.</h2>
        </div>
        <p>
          Agree the visit schedule, priority work areas and viewpoints before
          the first flight. Weather, site access and operational requirements
          may affect capture timing.
        </p>
      </div>
      <div
        class="frequency-options"
        role="group"
        aria-label="Monitoring frequency"
      >
        <button
          v-for="item in choices"
          :key="item[0]"
          :aria-pressed="visit === item[0]"
          @click="visit = item[0]!"
        >
          <strong>{{ item[0] }}</strong
          ><span>{{ item[1] }}</span>
        </button>
      </div>
      <div class="delivery-example">
        <div>
          <p class="eyebrow">Illustrative handover structure</p>
          <h3>Find the visit.<br />Find the viewpoint.</h3>
          <p>
            Selected photographs can be grouped by monitoring date and agreed
            viewpoint. Comparisons, footage and time-lapse are included only
            where scoped.
          </p>
        </div>
        <pre aria-label="Example construction monitoring folder structure">
Project visual record/
  Visit-01_YYYY-MM-DD/
    01_Site-overviews/
    02_Agreed-viewpoints/
    03_Selected-details/
    Capture-notes.txt
  Progress-comparisons/
  Agreed-video-deliverables/</pre>
      </div>
      <p class="caption">
        Example organisation only. Visual monitoring complements engineering
        assessments, statutory inspections and formal construction supervision;
        it does not replace them.
      </p>
    </div>
  </section>
</template>
