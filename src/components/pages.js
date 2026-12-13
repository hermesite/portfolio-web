import {FileAttachment} from "observablehq:stdlib";

// Single source for the navbar (observablehq.config.js) and the workspace menu (index.md).
// `disciplines` and `tools` (ids of components/catalog.js) of the works feed the related projects (components/related.js);
// keep them in sync with the stack shown in each work page.
// Works of the "Personal projects" group that set a `cover` (FileAttachment with a literal path) show up in the home page gallery:
// add a `cover` to every new personal project.
export const pages = [
  {
    name: "Personal projects",
    pages: [
      {name: "Pangea Low Cost", path: "/works/2013-pangea", lead: "Some lead text", cover: FileAttachment("../images/2013-pangea/01-folding-map.png"), disciplines: ["dataviz", "frontend", "design"], tools: ["html", "css", "javascript", "d3"]},
      {name: "David Bowie", path: "/works/2017-bowie-covers", lead: "Artists covering the iconic musician", cover: FileAttachment("../images/2017-bowie-covers/mosaic.png"), disciplines: ["dataviz", "frontend", "design"], tools: ["html", "css", "javascript", "d3"]},
      {name: "Puentes de l'Hospitalet del Llobregat", path: "/works/2025-lh-bridges", lead: "Urban hikes exploring the city's bridges", cover: FileAttachment("../images/2025-lh-bridges/B02.png"), disciplines: ["dataviz", "design", "aidev"], tools: ["html", "css", "javascript", "d3"]},
    ]
  },
  {
    name: "Selected experiences",
    pages: [
      {name: "Scholarly Platforms", path: "/works/2023-selected-experience-scholarly-platforms", lead: "Explanation", disciplines: ["ui", "dataviz", "frontend"], tools: []},
      {name: "Data Storytelling", path: "/works/2020-storytelling", lead: "Presentation", disciplines: ["dataviz", "ux", "ui", "frontend"], tools: ["html", "css", "javascript", "d3", "leaflet", "git"]},
      {name: "Regional Data Platforms", path: "/works/2019-data-platforms", lead: "Presentation", disciplines: ["ui", "ux", "design", "aidev"], tools: ["html", "css", "javascript"]},
      {name: "5W Quiz games collection", path: "/works/2018-5w-quiz-games", lead: "Presentation", disciplines: ["frontend", "dataviz"], tools: ["html", "css", "javascript", "svg"]},
      {name: "Third Pole Geolab", path: "/works/2017-third-pole", lead: "Presentation", disciplines: ["frontend", "gis"], tools: ["html", "css", "javascript", "d3", "leaflet", "git"]},
      {name: "ADCE Interactive archive", path: "/works/2016-adce", lead: "Presentation", disciplines: ["dataviz", "frontend"], tools: ["html", "css", "javascript", "d3"]},
    ]
  },
];
