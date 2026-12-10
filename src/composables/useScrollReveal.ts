import { onMounted } from "vue";
export function useScrollReveal() {
  onMounted(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((element) => {
        element.animate(
          [{ transform: "translateY(10px)" }, { transform: "translateY(0)" }],
          { duration: 450, easing: "ease-out" },
        );
      });
  });
}
