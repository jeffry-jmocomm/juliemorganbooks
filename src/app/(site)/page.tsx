import type { Metadata } from "next";
import MercyPage from "./mercy/page";

/*
 * The Forbidden Kiss campaign is the homepage while the campaign runs.
 * To switch back after the campaign, replace everything in this file with:
 *
 *   export { default } from "./books/page";
 */
export const metadata: Metadata = {
  title: "Julie Morgan | USA Today Bestselling Author & The Forbidden Kiss Campaign",
  description:
    "Explore Julie Morgan's Mercy in Fire (Book 1 of The Mercybound Saga), The Forbidden Kiss partnership with Tropical Smoothie Cafe, and the $1,000 Search for Arielle.",
  openGraph: {
    title: "Julie Morgan | USA Today Bestselling Author & The Forbidden Kiss Campaign",
    description:
      "Explore Julie Morgan's Mercy in Fire (Book 1 of The Mercybound Saga), The Forbidden Kiss partnership with Tropical Smoothie Cafe, and the $1,000 Search for Arielle.",
    url: "https://www.juliemorganbooks.com",
    images: [
      {
        url: "https://www.juliemorganbooks.com/mercy/hero-rain-couple.webp",
        width: 1600,
        height: 900,
        alt: "The Forbidden Kiss by Julie Morgan",
      },
    ],
  },
};

export default MercyPage;
