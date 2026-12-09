<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue'
import ServiceContent from '../components/ServiceContent.vue'
import AssetImage from '../components/AssetImage.vue'
import ApproachSection from '../components/ApproachSection.vue'
import ContactCTA from '../components/ContactCTA.vue'
import { services } from '../data/services'
import { useScrollReveal } from '../composables/useScrollReveal'
const service = services[2]!
useScrollReveal()
</script>
<template><HeroSection :title="service.headline" :description="service.description" :image="service.image" :alt="service.alt" label="Drone pest control monitoring"/><section class="scope-note"><div class="wrap"><strong>Supporting pest professionals.</strong> Visual monitoring helps direct follow-up inspection. It does not confirm mosquito breeding, diagnose infestations, detect all pests or provide pest treatment. No pesticide spraying is offered.</div></section><ServiceContent :service="service"/><section class="section"><div class="wrap annotated-grid"><div class="annotated-image"><AssetImage :src="service.image" :alt="service.alt"/><span class="annotation annotation-one">Roof drainage · review area</span><span class="annotation annotation-two">Gutter line · review area</span></div><div data-reveal><p class="eyebrow">From observation to follow-up</p><h2>Make the next inspection more informed.</h2><p>Annotated images can highlight visible features for review by your facilities or pest management team. Location references, where available, help connect the image to the area on site.</p><p class="caption">Illustrative annotation layout only. Labels identify example review areas and are not findings, confirmed defects or evidence of pests.</p></div></div></section><ApproachSection/><ContactCTA/></template>
