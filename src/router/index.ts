import { createRouter, createWebHashHistory } from "vue-router";
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("../views/HomeView.vue"),
      meta: { title: "Drone Services" },
    },
    {
      path: "/aerial-photography",
      name: "aerial",
      component: () => import("../views/AerialPhotographyView.vue"),
      meta: { title: "Aerial Photography & Videography" },
    },
    {
      path: "/construction-monitoring",
      name: "construction",
      component: () => import("../views/ConstructionMonitoringView.vue"),
      meta: { title: "Construction Progress Monitoring" },
    },
    {
      path: "/pest-monitoring",
      name: "pest",
      component: () => import("../views/PestMonitoringView.vue"),
      meta: { title: "Drone Pest Control & Thermal Monitoring" },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("../views/NotFoundView.vue"),
      meta: { title: "Page Not Found" },
    },
  ],
  async scrollBehavior(to, from, saved) {
    if (saved) return saved;
    if (to.hash) {
      let target: HTMLElement | null = null;
      for (let frame = 0; frame < 120; frame++) {
        target = document.getElementById(to.hash.slice(1));
        if (target) break;
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => resolve()),
        );
      }
      if (!target) return { top: 0 };
      const header =
        document.querySelector(".site-header")?.getBoundingClientRect()
          .height || 92;
      const subnav =
        document.querySelector(".service-subnav")?.getBoundingClientRect()
          .height || 0;
      return { el: target, top: header + subnav + 24 };
    }
    if (to.path !== from.path) return { top: 0 };
    return { top: 0 };
  },
});
const descriptions: Record<string, string> = {
  home: "Commercial drone services in Singapore: aerial imaging, construction progress documentation and thermal pest monitoring.",
  aerial:
    "Professional aerial photography and cinematic videography for property presentations, corporate communications and commercial marketing.",
  construction:
    "Scheduled aerial construction documentation, milestone imagery, progress comparisons and organised project records.",
  pest: "Drone Pest Control & Thermal Monitoring: thermal and visible-light observations for pest, vector, municipal and facilities teams in Singapore.",
};
router.afterEach((to) => {
  document.title = `${String(to.meta.title)} | Apollo Global Academy`;
  const description =
    descriptions[String(to.name)] ||
    "Apollo Global Academy commercial drone services.";
  for (const [name, content] of [
    ["description", description],
    ["og:title", document.title],
    ["og:description", description],
    ["og:type", "website"],
    ["og:url", location.href],
    ["twitter:card", "summary_large_image"],
    ["twitter:title", document.title],
    ["twitter:description", description],
  ]) {
    const property = name.startsWith("og:");
    let tag = document.head.querySelector<HTMLMetaElement>(
      `meta[${property ? "property" : "name"}="${name}"]`,
    );
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(property ? "property" : "name", name);
      document.head.appendChild(tag);
    }
    tag.content = content;
  }
});
export default router;
