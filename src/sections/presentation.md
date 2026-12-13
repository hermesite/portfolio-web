---
title: "Presentation"
toc: true
---

```js
import {processCards, hideProfileWhenInAboutPane} from "../components/presentation.js";

hideProfileWhenInAboutPane(document.getElementById("presentation-profile"));
```

<header class="">

<div class="card rounded-0 border-0">
<img id="presentation-profile" class="w-100 mx-auto" style="max-width: 280px" src="../images/profile.jpeg" alt="Hermes Carretero" loading="lazy" />
<div class="card-body bg-secondary fg-white">

## About me
#### I specialise in building data-based products from definition to delivery.

```js
import {stack} from "../components/stack.js";
display(stack({
  disciplines: ["dataviz", "frontend", "design", "gis", "aidev", "ux", "ui"],
}));
```

*I have over 20 years of experience designing, developing and delivering high-quality digital products. Since 2010 I have specialised in data visualisation, intensive data usage and data platforms with complex UIs and intuitive interaction techniques, working across UX, UI design and front-end development.*

</div>


</div>

<div class="alert theme-primary rounded-0 border-0">

### Dataglow Studio

I am currently creating a data products studio: [Dataglow Studio](https://dataglow.studio)

</div>

</header>

<div class="p-6">

## Personal projects
This is a selection of side projects and experiments that I created in order to learn new technologies or to put processes that I had learnt into practice. They also serve to satisfy my curiosity.

```js
import {gallery} from "../components/gallery.js";
import {pages} from "../components/pages.js";

const personal = pages.find((group) => group.name === "Personal projects").pages.filter((work) => work.cover);
display(html`<div class="p-6">${gallery(personal.map((work) => ({src: work.cover, caption: work.name, showCaption: true, href: work.path})))}</div>`);
```

</div>

<div class="p-6">

## Process
*Over time, while working on different projects with different people and within different corporate cultures, I discovered that the one constant is the process you follow when facing different projects or project stages.*

</div>

```js
display(processCards(await FileAttachment("../data/process.json").json()));
```
