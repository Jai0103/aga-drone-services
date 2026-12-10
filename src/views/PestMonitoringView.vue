<script setup lang="ts">
import AssetImage from "../components/AssetImage.vue";
import ThermalGallery from "../components/ThermalGallery.vue";
import ThermalComparison from "../components/ThermalComparison.vue";
import ReportPreview from "../components/ReportPreview.vue";
import FAQSection from "../components/FAQSection.vue";
import ServiceNav from "../components/ServiceNav.vue";
import { services } from "../data/services";
import { details } from "../data/serviceDetails";
import { monitoringWorkflow } from "../data/thermal";
import { company } from "../data/company";
const service = services[2]!;
const applications = [
  {
    title: "Rodent Activity Monitoring",
    image: "thermal-rodent-vegetation.webp",
    text: "Suitable night-time thermal inspections can highlight potential rodent activity across drainage networks, grass patches, vegetation, vacant land, waste collection areas and building perimeters.",
    follow:
      "Review the observations with qualified pest personnel and prioritise ground checks.",
  },
  {
    title: "Potential Rodent Burrow Identification",
    image: "thermal-potential-burrow.webp",
    text: "Visual and thermal context can support the identification of suspected locations or areas associated with activity.",
    follow:
      "Physical verification is necessary where appropriate. Drones cannot see underground or confirm an active burrow from a thermal signature alone.",
  },
  {
    title: "Stagnant Water & Potential Breeding Conditions",
    image: "thermal-visual-stagnant-water.webp",
    text: "Review potential accumulation across vacant land, construction drains, drainage channels, depressions, rooftops, gutters and difficult-to-access areas.",
    follow:
      "Water accumulation requires follow-up assessment. Aerial imagery does not independently confirm mosquito larvae or breeding.",
  },
  {
    title: "Litter & Environmental Monitoring",
    image: "thermal-litter-observation.webp",
    text: "Document visible litter, waste and environmental conditions that may contribute to pest activity across public spaces, bin centres, industrial premises and commercial properties.",
    follow:
      "Confirm housekeeping and maintenance requirements using visible context and ground inspection.",
  },
];
const environments = [
  "Municipal areas",
  "Public parks & open spaces",
  "Commercial properties",
  "Industrial estates",
  "Vacant land",
  "Construction developments",
  "Drainage networks",
  "Waste collection areas",
  "Building perimeters",
  "Vegetated areas",
  "Rooftops & elevated locations",
];
</script>
<template>
  <div class="thermal-page">
    <header class="thermal-opening">
      <div class="wrap thermal-opening-grid">
        <div>
          <p class="eyebrow">
            Thermal Drone Inspections | Pest & Vector Monitoring
          </p>
          <h1>See Beyond<br /><span>the Visible.</span></h1>
          <h2>Advanced Aerial Monitoring for Proactive Pest Management.</h2>
          <p>{{ service.description }}</p>
          <p>
            Complement ground inspection programmes, extend monitoring coverage
            and support targeted follow-up.
          </p>
          <a class="button button-white" :href="company.contact"
            >Discuss Your Project</a
          ><RouterLink
            class="text-link"
            :to="{ path: $route.path, hash: '#technology' }"
            >Explore Thermal Monitoring</RouterLink
          >
        </div>
        <figure>
          <AssetImage :src="service.image" :alt="service.alt" eager />
          <figcaption>
            Approved historical thermogram · Original observation marker<br />Reference
            imagery, not an AGA project or live detection
          </figcaption>
        </figure>
      </div>
    </header>
    <ServiceNav />
    <section id="capabilities" class="section thermal-introduction">
      <div class="wrap thermal-section-heading">
        <div>
          <p class="eyebrow">Thermal technology for pest management</p>
          <h2>A More Informed Approach to Pest and Vector Monitoring.</h2>
        </div>
        <div>
          <p>
            Conventional monitoring can be labour-intensive across extensive
            municipal areas, vegetation, drainage networks and vacant land.
            Nocturnal activity can also be difficult to observe during daytime
            checks.
          </p>
          <p>
            Drone-mounted thermal imaging detects differences in apparent
            surface temperature and highlights signatures that may warrant
            investigation. Visible-light images and structured reporting provide
            context for the professional team.
          </p>
          <p>
            AGA's proposed service supports pest control providers, municipal
            operations, government agencies, town councils, facilities managers,
            managing agents, property owners, industrial operators, construction
            companies and environmental teams. These are intended applications,
            not a client list.
          </p>
        </div>
      </div>
    </section>
    <section class="thermal-applications">
      <article
        v-for="(item, i) in applications"
        :key="item.title"
        class="wrap thermal-application"
      >
        <figure>
          <AssetImage
            :src="'images/pest-monitoring/thermal/' + item.image"
            :alt="item.title + ' — approved historical reference'"
          />
          <figcaption>Historical reference · Not an AGA project</figcaption>
        </figure>
        <div>
          <p class="eyebrow">Monitoring application {{ i + 1 }}</p>
          <h2>{{ item.title }}</h2>
          <p>{{ item.text }}</p>
          <p class="application-follow">{{ item.follow }}</p>
        </div>
      </article>
    </section>
    <ThermalComparison /><ThermalGallery />
    <section class="section environment-section">
      <div class="wrap">
        <div class="thermal-section-heading">
          <div>
            <p class="eyebrow">Suitable monitoring environments</p>
            <h2>From municipal grounds<br />to commercial estates.</h2>
          </div>
          <p>
            Define the inspection area around the actual concern. Monitoring
            feasibility depends on access, surrounding activity, visibility,
            weather and applicable aviation requirements.
          </p>
        </div>
        <ul class="environment-list">
          <li v-for="item in environments" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>
    <section id="process" class="section thermal-workflow">
      <div class="wrap">
        <div class="thermal-section-heading">
          <div>
            <p class="eyebrow">Operational workflow</p>
            <h2>From aerial observation<br />to targeted follow-up.</h2>
          </div>
          <p>
            Plan capture around the operational objective and connect the
            imagery to a practical review process. Ground verification and
            treatment remain the responsibility of the relevant qualified
            personnel.
          </p>
        </div>
        <ol>
          <li v-for="item in monitoringWorkflow" :key="item[0]">
            <h3>{{ item[0] }}</h3>
            <p>{{ item[1] }}</p>
          </li>
        </ol>
      </div>
    </section>
    <ReportPreview />
    <section class="section thermal-benefits">
      <div class="wrap">
        <div class="thermal-section-heading">
          <div>
            <p class="eyebrow">Operational value</p>
            <h2>Greater coverage.<br />More targeted ground inspections.</h2>
          </div>
          <p>
            Use an additional observation method to focus specialist effort and
            maintain more structured records. No detection accuracy, manpower
            saving or prevention outcome is guaranteed.
          </p>
        </div>
        <ul>
          <li v-for="item in service.benefits" :key="item">{{ item }}</li>
        </ul>
        <details>
          <summary>Potential agreed deliverables</summary>
          <ul>
            <li v-for="item in service.deliverables" :key="item">{{ item }}</li>
          </ul>
        </details>
      </div>
    </section>
    <FAQSection
      :items="details[service.slug]!.faqs"
      title="Thermal monitoring. Clear expectations."
    />
    <section class="section thermal-enquiry">
      <div class="wrap">
        <p class="eyebrow">Discuss Your Project</p>
        <h2>Smarter Monitoring Starts<br />with a Clearer View.</h2>
        <p>
          Enhance your pest and vector monitoring programme with thermal and
          visual inspections. Discuss targeted capture or recurring monitoring
          across a larger operational area.
        </p>
        <p>
          Include the project location, service required, intended application,
          preferred schedule, frequency and deliverables.
        </p>
        <a class="button button-white" :href="company.contact"
          >Discuss Your Project</a
        ><span
          >Thermal and visual monitoring only. No pesticide spraying or pest
          treatment.</span
        >
      </div>
    </section>
  </div>
</template>
