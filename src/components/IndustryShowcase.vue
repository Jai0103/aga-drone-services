<script setup lang="ts">
import { ref } from "vue";
import AssetImage from "./AssetImage.vue";

const industries = [
  {
    title: "Construction & infrastructure",
    image: "images/construction/site.webp",
    text: "Keep a consistent visual record as a site develops. Agreed viewpoints and periodic visits support progress reviews and stakeholder updates.",
    uses: "Site overviews / Milestone records / Progress comparisons",
    route: "/construction-monitoring",
  },
  {
    title: "Property development",
    image: "images/aerial/architecture.webp",
    text: "Show a development in its wider setting. Architectural photography and aerial footage help communicate scale, context and the character of a place.",
    uses: "Property presentations / Architectural features / Development showcases",
    route: "/aerial-photography",
  },
  {
    title: "Facilities management",
    image: "images/pest-monitoring/rooftop.webp",
    text: "Review selected external areas that are difficult to see from the ground. Visual records help facilities professionals decide where closer inspection is needed.",
    uses: "Roof visibility / Drainage review / Follow-up planning",
    route: "/pest-monitoring",
  },
  {
    title: "Commercial & industrial property",
    image: "images/home/operator.webp",
    text: "Plan capture around site access, occupants and operational activity. Agree the views and deliverables that best support your property or facilities team.",
    uses: "External perspectives / Planned site capture / Organised visual records",
    route: "/aerial-photography",
  },
  {
    title: "Pest management",
    image: "images/pest-monitoring/rooftop.webp",
    text: "Add an aerial observation layer to an existing pest management programme. Images support professional review; they do not confirm breeding or diagnose infestation.",
    uses: "Potential review areas / Annotated images / Periodic comparison",
    route: "/pest-monitoring",
  },
  {
    title: "Corporate communications",
    image: "images/aerial/architecture.webp",
    text: "Build a purposeful library of aerial imagery for presentations, corporate stories and promotional content, with the required usage and editing agreed in advance.",
    uses: "Corporate films / Campaign imagery / Presentation assets",
    route: "/aerial-photography",
  },
];

const active = ref(0);

function select(index: number, focus = false) {
  active.value = index;

  if (focus) {
    document.getElementById("industry-" + index)?.focus();
  }
}

function keys(event: KeyboardEvent, index: number) {
  let next = index;

  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
    next = (index + 1) % industries.length;
  } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
    next = (index + industries.length - 1) % industries.length;
  } else if (event.key === "Home") {
    next = 0;
  } else if (event.key === "End") {
    next = industries.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  select(next, true);
}
</script>

<template>
  <section class="section industry-experience">
    <div class="wrap">
      <div class="chapter-heading">
        <p class="eyebrow">04 / Industry applications</p>
        <h2>
          A different view.<br />
          For your working world.
        </h2>
      </div>

      <div class="industry-composition">
        <div
          class="industry-selector"
          role="tablist"
          aria-label="Explore industry applications"
          aria-orientation="vertical"
        >
          <button
            v-for="(industry, i) in industries"
            :id="'industry-' + i"
            :key="industry.title"
            role="tab"
            :aria-selected="active === i"
            :tabindex="active === i ? 0 : -1"
            aria-controls="industry-panel"
            @click="select(i)"
            @keydown="keys($event, i)"
          >
            <span>{{ industry.title }}</span>
            <span aria-hidden="true">
              {{ active === i ? "−" : "+" }}
            </span>
          </button>
        </div>

        <div
          id="industry-panel"
          class="industry-panel"
          role="tabpanel"
          :aria-labelledby="'industry-' + active"
          tabindex="0"
        >
          <Transition name="image-crossfade" mode="out-in">
            <AssetImage
              :key="industries[active]!.image"
              :src="industries[active]!.image"
              :alt="
                industries[active]!.title + ' — AI-generated illustration'
              "
            />
          </Transition>

          <span class="image-credit">
            Illustrative imagery · Not a client project
          </span>

          <div class="industry-caption">
            <h3>{{ industries[active]!.title }}</h3>
            <p>{{ industries[active]!.text }}</p>
            <p class="industry-uses">
              {{ industries[active]!.uses }}
            </p>

            <RouterLink
              class="text-link"
              :to="industries[active]!.route"
            >
              Explore the relevant service
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
