"use client";

// GSAP for client components: plugins register once, and the page's two eases live here.
// io: wipes, travel and big moves. out: arrivals.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
  CustomEase.create("io", ".76,0,.24,1");
  CustomEase.create("out", ".25,1,.5,1");
}

export { gsap, ScrollTrigger, useGSAP };
