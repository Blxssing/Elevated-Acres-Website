"use client";

import { useEffect } from "react";

/**
 * Loads the design kit's motion layer and scroll moments (public/assets, plain ES modules)
 * once React has hydrated: both rewrite parts of the DOM (the hero's words, a moment's
 * steps), which must not happen before hydration. Without JavaScript, under reduced motion
 * or if a module fails, every section shows its finished state.
 */
export function HomeMotion() {
  useEffect(() => {
    if (document.getElementById("kit-motion")) return;
    const s = document.createElement("script");
    s.type = "module";
    s.id = "kit-motion";
    s.textContent =
      "import('/assets/motion/motion.js').then(m=>m.init()).catch(()=>document.documentElement.classList.add('m-enter-done'));" +
      "import('/assets/moments/moments.js').catch(()=>document.documentElement.classList.add('mo-safe'));";
    document.body.appendChild(s);
  }, []);
  return null;
}

/** The head lines the kit expects before first paint (inline, in the page body's first lines). */
export const motionHeadScript =
  "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);";
