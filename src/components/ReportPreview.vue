<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";
const expanded = ref(false);
</script>
<template>
  <section id="deliverables" class="section report-section">
    <div class="wrap report-composition">
      <div class="report-intro">
        <p class="eyebrow">Professional inspection reporting</p>
        <h2>A clear record.<br />An actionable handover.</h2>
        <p>
          Agree the reporting format before capture: inspection overview,
          monitoring date and area, coverage summary, observation categories,
          imagery and recommended ground verification.
        </p>
        <p>
          Location references, comparisons with previous visits and follow-up
          status can be included where available and agreed.
        </p>
        <button
          class="text-link"
          :aria-expanded="expanded"
          aria-controls="sample-report-detail"
          @click="expanded = !expanded"
        >
          {{ expanded ? "Close sample record" : "Explore the sample record" }}
        </button>
      </div>
      <article class="sample-report">
        <header>
          <span>AGA / Thermal & visual monitoring</span
          ><strong>Illustrative report template</strong>
        </header>
        <div class="report-title">
          <p class="eyebrow">Observation record / Sample A</p>
          <h3>Waste collection area</h3>
          <p>
            Historical imagery. Example wording only.<br />Not an AGA-issued
            inspection report.
          </p>
        </div>
        <AssetImage
          src="images/pest-monitoring/thermal/thermal-visual-bin-centre.webp"
          alt="Approved historical thermal and visible-light reference pair used in an illustrative report template"
        />
        <dl>
          <div>
            <dt>Observation category</dt>
            <dd>Potential rodent activity</dd>
          </div>
          <div>
            <dt>Monitoring reference</dt>
            <dd>Example area A · Date to be recorded</dd>
          </div>
          <div>
            <dt>Review status</dt>
            <dd>Ground verification required</dd>
          </div>
        </dl>
        <div
          v-if="expanded"
          id="sample-report-detail"
          class="sample-report-detail"
        >
          <h4>Thermogram observation</h4>
          <p>
            The historical reference includes a marked observation near a waste
            collection area. Image interpretation requires visible context and
            professional review.
          </p>
          <h4>Recommended ground follow-up</h4>
          <p>
            Inspect housekeeping and potential food sources, verify the
            observation and record the responsible team's findings. Any pest
            treatment remains outside this drone monitoring scope.
          </p>
          <h4>Comparison and follow-up</h4>
          <p>
            Record the previous-visit reference and follow-up status when
            supplied. No completed action or improvement is asserted in this
            sample.
          </p>
        </div>
        <footer>
          Original AGA template design · Historical image used with approval
        </footer>
      </article>
    </div>
  </section>
</template>
