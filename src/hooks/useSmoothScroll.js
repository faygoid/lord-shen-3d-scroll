import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll(progressRef, calm = false) {
  useEffect(() => {
    const reduced = calm || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced ? null : new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false });
    const onScroll = () => ScrollTrigger.update();
    if (lenis) lenis.on("scroll", onScroll);
    const tick = (time) => { if (lenis) lenis.raf(time * 1000); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: reduced ? false : 0.6,
      onUpdate: (self) => { progressRef.current = self.progress; }
    });

    return () => {
      trigger.kill();
      gsap.ticker.remove(tick);
      if (lenis) { lenis.off("scroll", onScroll); lenis.destroy(); }
    };
  }, [progressRef, calm]);
}
