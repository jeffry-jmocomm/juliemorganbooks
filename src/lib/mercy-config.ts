// Single place to edit campaign details for the /mercy page.

export const REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeNjBv67QXOfZyE0USiLM0SEbKJ_e5KDleYFEV5rRbEPlAb2A/viewform";

export const PARTNERSHIP_TAGLINE =
  "In partnership with Tropical Smoothie Cafe at select locations.";

export const PREORDER_URL = "https://books2read.com/mercyinfire";

export const SPONSORSHIP_FORM_URL = "https://formspree.io/f/mjyrbzbj";

// Update this pill when Phase Two timing changes.
export const PHASE_TWO_PILL = "Launching soon: stay tuned";

export const LOCATIONS = [
  {
    label: "Initial Activation",
    name: "Tropical Smoothie Cafe, Central Florida Parkway area, Orlando",
    address: "5328 Central Florida Parkway, Orlando, FL 32821",
    note: "",
  },
  {
    label: "Second Activation",
    name: "Tropical Smoothie Cafe",
    address: "1700 W. Sand Lake Road, Orlando, FL 32809",
    note: "Opening and activation dates remain subject to confirmation.",
  },
  {
    label: "Future Expansion",
    name: "Additional locations",
    address: "",
    note: "Subject to approval and campaign performance.",
  },
];

// Media files. Files in /public/mercy are optional unless noted in the install notes.
export const MEDIA = {
  cover: "/mercy/mercy-in-fire-cover.webp",
  coverFallback: "/the-mercy-bound-saga-mercy-in-fire.jpg",
  storyArt: "/mercy/jace-and-arielle-rain.webp",
  heroArt: "/mercy/hero-rain-couple.webp",
  smoothie: "/mercy/forbidden-kiss-smoothie.webp",
  castingPoster: "/mercy/search-for-arielle-poster.webp",
  jaceArt: "/mercy/search-for-jace-teaser.webp",
  trailerPoster: "/mercy/mercy-in-fire-teaser-poster.webp",
  trailerSources: [
    { src: "/mercy/mercy-in-fire-trailer-16x9.mp4", type: "video/mp4" },
    { src: "/mercy/mercy-in-fire-teaser-720.mp4", type: "video/mp4" },
    { src: "/mercy-in-fire-teaser.mp4", type: "video/mp4" },
  ],
};
