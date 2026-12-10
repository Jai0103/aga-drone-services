<script setup lang="ts">
import { ref } from "vue";
import { ChevronsLeftRight } from "@lucide/vue";
import AssetImage from "./AssetImage.vue";
import { constructionVisits } from "../data/construction";
const earlier=ref(0),later=ref(3),position=ref(50);
let pointer:number|null=null;
function updatePosition(event:PointerEvent){const bounds=(event.currentTarget as HTMLInputElement).getBoundingClientRect();position.value=Math.round(Math.max(0,Math.min(100,((event.clientX-bounds.left)/bounds.width)*100)));}
function startDrag(event:PointerEvent){if(!event.isPrimary||event.button!==0)return;event.preventDefault();const input=event.currentTarget as HTMLInputElement;input.focus({preventScroll:true});input.setPointerCapture(event.pointerId);pointer=event.pointerId;updatePosition(event);}
function drag(event:PointerEvent){if(pointer===event.pointerId)updatePosition(event);}
function stopDrag(event:PointerEvent){if(pointer!==event.pointerId)return;if(event.type==='pointerup')updatePosition(event);const input=event.currentTarget as HTMLInputElement;if(input.hasPointerCapture(event.pointerId))input.releasePointerCapture(event.pointerId);pointer=null;}
</script>
<template>
 <div class="project-comparison-controls">
  <label>First visit<select v-model.number="earlier"><option v-for="(visit,i) in constructionVisits" :key="visit.date" :value="i">{{visit.period}}</option></select></label>
  <label>Second visit<select v-model.number="later"><option v-for="(visit,i) in constructionVisits" :key="visit.date" :value="i">{{visit.period}}</option></select></label>
 </div>
 <figure class="comparison-figure">
  <div class="comparison project-drag-comparison">
   <AssetImage class="comparison-base" :src="constructionVisits[later]!.image" :alt="constructionVisits[later]!.title+' — '+constructionVisits[later]!.period"/>
   <div class="comparison-overlay" :style="{clipPath:`inset(0 ${100-position}% 0 0)`}"><AssetImage :src="constructionVisits[earlier]!.image" :alt="constructionVisits[earlier]!.title+' — '+constructionVisits[earlier]!.period"/></div>
   <span class="compare-label before">{{constructionVisits[earlier]!.period}}</span><span class="compare-label after">{{constructionVisits[later]!.period}}</span>
   <div class="comparison-line" :style="{left:position+'%'}"><span><ChevronsLeftRight :size="24" aria-hidden="true"/></span></div>
   <input v-model.number="position" class="comparison-input" type="range" min="0" max="100" step="1" aria-label="Drag to compare construction milestones" :aria-valuetext="`${position}% ${constructionVisits[earlier]!.period} visible; ${100-position}% ${constructionVisits[later]!.period} visible`" aria-describedby="project-comparison-note" @pointerdown="startDrag" @pointermove="drag" @pointerup="stopDrag" @pointercancel="stopDrag" @lostpointercapture="pointer=null"/>
  </div>
  <figcaption id="project-comparison-note" class="caption">Drag across the photograph to reveal each milestone. On a keyboard, focus the comparison and use the arrow keys. Real photographs of the same development; viewpoints vary, so features may not line up exactly. This is a visual comparison, not a measured survey.</figcaption>
 </figure>
</template>
<style>
.construction-page .comparison.project-drag-comparison{aspect-ratio:4/3}
.project-drag-comparison .asset-image{width:100%;height:100%}
.project-drag-comparison img{object-fit:contain}
.project-drag-comparison .comparison-input{touch-action:pan-y}
.project-drag-comparison .compare-label{pointer-events:none}
.project-drag-comparison .comparison-line>span{box-shadow:0 3px 18px #0005}
</style>
