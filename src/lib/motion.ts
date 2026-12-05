// Whether the cinematic layer runs. The static page is the real page: tall scenes, sticky stages and
// hidden-until-revealed states exist only under html.is-motion, which is set before first paint when
// the visitor has not asked for reduced motion (or turned motion off with the footer switch).

// Runs in <head> before the first paint. If the client never boots (script error), the page drops
// back to its static form after 4 s instead of leaving anything hidden.
export const MOTION_GATE = `(function(d,w){var h=d.documentElement,p=null;h.classList.add('js');try{p=localStorage.getItem('motion')}catch(e){}if(p==='off'||(p!=='on'&&!w.matchMedia('(prefers-reduced-motion: no-preference)').matches))return;h.classList.add('is-motion');setTimeout(function(){if(!w.__motionBooted)h.classList.remove('is-motion')},4000)})(document,window)`;

// The same decision, for client code. Read this rather than the class: in development React's Strict
// Mode remounts <html> and resets its class list to the one in the layout.
export function motionWelcome(): boolean {
  if (typeof window === "undefined") return false;
  let pref: string | null = null;
  try {
    pref = localStorage.getItem("motion");
  } catch {}
  if (pref === "off") return false;
  if (pref === "on") return true;
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

export function setMotion(on: boolean) {
  try {
    localStorage.setItem("motion", on ? "on" : "off");
  } catch {}
  window.location.reload();
}

export const PHONE = "(max-width: 767.98px)";
