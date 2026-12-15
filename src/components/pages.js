import { FileAttachment } from "observablehq:stdlib";

// Single source for the navbar (observablehq.config.js) and the workspace menu (index.md).
// `disciplines` and `tools` (ids of components/catalog.js) of the works feed the related projects (components/related.js);
// keep them in sync with the stack shown in each work page.
// Works of the "Personal projects" group that set a `cover` (FileAttachment with a literal path) show up in the home page gallery:
// add a `cover` to every new personal project.
export const pages = [
  {
    name: "Personal projects",
    pages: [
      { name: "Puentes de l'Hospitalet del Llobregat", path: "/works/2025-lh-bridges", lead: "Discovering new urban hikes", cover: FileAttachment("../images/2025-lh-bridges/B02.png"), disciplines: ["dataviz", "design", "aidev"], tools: ["html", "css", "javascript", "d3"] },
      { name: "David Bowie", path: "/works/2017-bowie-covers", lead: "Artists covering the iconic musician", cover: FileAttachment("../images/2017-bowie-covers/mosaic.png"), disciplines: ["dataviz", "frontend", "design"], tools: ["html", "css", "javascript", "d3"] },
      { name: "Stereotypecelona", path: "/works/2014-stereotypecelona", lead: "Video journalism", cover: FileAttachment("../images/2014-stereotypecelona/01.png"), disciplines: ["dataviz", "design", "aidev"], tools: ["html", "css", "javascript", "d3"] },
      { name: "Pangea Low Cost", path: "/works/2013-pangea", lead: "Distances by price", cover: FileAttachment("../images/2013-pangea/01-folding-map.png"), disciplines: ["dataviz", "frontend", "design"], tools: ["html", "css", "javascript", "d3"] },
    ]
  },
  {
    name: "Selected experiences",
    pages: [
      { name: "Data Tools", path: "/works/se-scholarly-platforms", lead: "Exploration", disciplines: ["ui", "dataviz", "frontend"], tools: [] },
      { name: "Data Platforms", path: "/works/se-data-platforms", lead: "Explanation", disciplines: ["ui", "ux", "design", "aidev"], tools: ["html", "css", "javascript"] },
      { name: "Data Storytelling", path: "/works/se-storytelling", lead: "Presentation", disciplines: ["dataviz", "ux", "ui", "frontend"], tools: ["html", "css", "javascript", "d3", "leaflet", "git"] },
    ]
  },
];
