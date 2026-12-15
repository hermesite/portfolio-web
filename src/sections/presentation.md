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
<div class="card-body">

## About

### I am a professional UX and UI software developer who specialises in data visualisation and interaction techniques. I am experienced in building data-based products from definition to delivery.
  
*I have over 20 years' experience in the design, development and delivery of high-quality digital products. Since 2010, I have specialised in data visualisation and intensive data usage, as well as data platforms with complex user interfaces (UIs) and intuitive interaction techniques. I have worked across UX and UI design, as well as front-end development.*

```js
import {stack} from "../components/stack.js";
display(stack({
  disciplines: ["dataviz", "frontend", "design", "gis", "aidev", "ux", "ui"],
}));
```

</div>

</div>

<div class="alert theme-primary rounded-0 border-0 flex-column align-items-stretch">

<h3 class="alert-heading">dataglow</h3>

I am currently offering my services at [dataglow.studio](https://dataglow.studio)

</div>

</header>



<div class="p-6">

### Personal projects
This is a selection of side projects and experiments that I created in order to learn new technologies or to put processes that I had learnt into practice. They also serve to satisfy my curiosity.

</div>

<div class="p-6">

```js
import {gallery} from "../components/gallery.js";
import {pages} from "../components/pages.js";


const personal = pages.find((group) => group.name === "Personal projects").pages.filter((work) => work.cover);
display(html`<div class="">${gallery(personal.map((work) => ({src: work.cover, caption: work.name, showCaption: true, href: work.path})))}</div>`);
```
</div>

<div class="p-6">

### Publications
During my time at [SIRIS Academic](https://sirisacademic.com), I was involved in creating data visualisations and interactive applications to support scientific research:
- [The global map of science according to EU funding](https://www.leidenmadtrics.nl/articles/the-global-map-of-science-according-to-eu-funding)
- [Towards building a monitoring platform for a challenge-oriented smart specialisation with RIS3-MCAT](https://arxiv.org/pdf/2401.10900)

</div>


<div class="p-6">

### Summary

Senior UX & UI designer and front-end developer with over 20 years of experience designing and delivering digital products. Since 2010 I have specialised in data visualisation and complex interaction design for scientific, governmental and citizen-focused projects. I work directly with development teams, bridging design and engineering through hands-on prototyping.

```js
display(html`<a class="btn-solid theme-primary" href=${FileAttachment("../files/hermes-carretero-resume.pdf").href} target="_blank" rel="noopener">Download resume (PDF)</a>`);
```

</div>

<div class="p-6">

### Process
*Over time, while working on different projects with different people and within different corporate cultures, I discovered that the one constant is the process you follow when facing different projects or project stages.*

</div>

```js
display(processCards(await FileAttachment("../data/process.json").json()));
```
