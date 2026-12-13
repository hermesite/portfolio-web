---
title: "Pangea Low Cost"
source: "https://hermesite.net/pangea/"
published: "2013-05-01T17:37:58"
year: 2013
---

<header class="p-6 bg-primary fg-white">

2013 - 2026 | Personal project

<hr/>

# Pangea Low Cost
### Maps that place destinations by flight price instead of by distance

<div class="py-4">

```js
import {stack} from "../components/stack.js";
display(stack({
  disciplines: ["dataviz", "frontend", "design"],
}));

```

</div>

</header>

<div class="p-6 alert theme-primary rounded-0 border-0">

*On a normal map, a city 2,000 km away always looks farther than a city 500 km away. Pangea redraws the map around your departure airport: a cheap flight pulls its destination closer, and an expensive flight pushes it away.*

</div>

<div class="p-6 bg-1">

##### Exploratory data tool
### Flight Price based Mapa Mundi
[Visit the project](https://pangea.hermesite.net/)

</div>

<div class="p-6 bg-3">

```js
import {gallery} from "../components/gallery.js";

display(gallery([
  {src: FileAttachment("../images/2013-pangea/01-folding-map.png"), alt: "Map", caption: "Pangea Folding Maps", showCaption: true},
  {src: FileAttachment("../images/2013-pangea/02-all-destinations.png"), alt: "Map", caption: "Album detail"},
  {src: FileAttachment("../images/2013-pangea/03-one-destination.png"), alt: "Map", caption: "Another"},
]));

```

</div>

<div class="p-6">

#### tech stack

```js
display(stack({
  tools: ["html", "css", "javascript", "d3"], // TODO: review (PHP backend?)
}));
```

</div>

```js
import {related} from "../components/related.js";

display(related());
```
