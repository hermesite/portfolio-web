---
title: "Pangea Low Cost"
source: "https://hermesite.net/pangea/"
published: "2013-05-01T17:37:58"
year: 2013
---

<header class="p-6">

2013 - 2026 | personal project

# Pangea Low Cost
#### Flight Price based Mapa Mundi

<div class="py-4">

```js
import {stack} from "../components/stack.js";
display(stack({
  disciplines: ["dataviz", "frontend", "design"],
}));
```


</div>

*On a normal map, a city 2,000 km away always looks farther than a city 500 km away. Pangea redraws the map around your departure airport: a cheap flight pulls its destination closer, and an expensive flight pushes it away.*
  
</header>

<div class="p-6 bg-1">

##### Exploratory data tool
### Maps that place destinations by flight price instead of by distance

[Visit the project website](https://pangea.hermesite.net/) 

</div>

<div class="p-6 bg-1">

  ```js
import {gallery} from "../components/gallery.js";

display(gallery([
  {src: FileAttachment("../images/2013-pangea/01-folding-map.png"), alt: "Map", caption: "Pangea Folding Maps", showCaption: true},
  {src: FileAttachment("../images/2013-pangea/02-all-destinations.png"), alt: "Map", caption: "Pangea Folding Maps", showCaption: true},
  {src: FileAttachment("../images/2013-pangea/03-one-destination.png"), alt: "Map", caption: "Pangea Folding Maps", showCaption: true},
]));

```

</div>

<div class="p-6 bg-1">


##### tech stack

```js
display(stack({
  tools: ["html", "css", "javascript", "d3"], // TODO: review (PHP backend?)
}));
```

</div>
