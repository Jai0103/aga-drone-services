<script setup lang="ts">
import AssetImage from "./AssetImage.vue";
import { asset } from "../data/company";
</script>
<template>
  <section class="section construction-fieldwork">
    <div class="wrap">
      <div class="chapter-heading">
        <p class="eyebrow">The view starts on site</p>
        <h2>Planned on the ground.<br />Documented from above.</h2>
        <p>
          Site coordination, an agreed capture brief and a suitable launch area
          support consistent project records. These supplied field photographs
          bring the practical preparation into view.
        </p>
      </div>
      <div class="construction-field-grid">
        <figure>
          <AssetImage
            src="images/construction/project/aga-field-operation.webp"
            alt="Supplied photograph of an operator wearing an AGA vest observing a drone beside a building"
          />
          <figcaption>
            On-site drone operation · Supplied field photograph
          </figcaption>
        </figure>
        <figure>
          <AssetImage
            src="images/construction/project/drone-launch-area.webp"
            alt="Supplied photograph of a drone on a landing mat with cones marking the surrounding area"
          />
          <figcaption>
            Launch-area preparation · Supplied field photograph
          </figcaption>
        </figure>
      </div>
      <div class="construction-planning-film">
        <div>
          <p class="eyebrow">Planning in focus</p>
          <h3>A capture plan with a purpose.</h3>
          <p>
            Agree viewpoints, coverage and the intended project record before
            each visit. A consistent brief helps the team organise imagery for
            comparison and reporting.
          </p>
          <p class="caption">
            AI-generated planning illustration supplied for this website. This
            clip is not evidence of a real flight, software capability or a
            completed AGA assignment.
          </p>
        </div>
        <figure>
          <video
            controls
            playsinline
            preload="none"
            :poster="
              asset('images/construction/project/planning-video-poster.webp')
            "
            aria-label="AI-generated illustration of tablet-based drone planning"
          >
            <source
              :src="asset('videos/construction-planning-illustration.mp4')"
              type="video/mp4"
            />
            Your browser does not support this video.
          </video>
          <figcaption>
            AI-generated illustration · 6-second silent clip · Play to view
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
