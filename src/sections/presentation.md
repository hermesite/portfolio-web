---
title: "Presentation"
toc: true
---

```js
import {processCards} from "../components/presentation.js";
```

<header class="">

<div class="card rounded-0 border-0">
<img class="w-100 d-block md:d-none" src="../images/profile.jpeg" alt="Hermes Carretero" loading="lazy" />
<div class="card-body">

## About me
#### *I specialise in building data-based products from definition to delivery.*
I have over 20 years experience in designing, developing and delivering high-quality products. Since 2010, I have specialised in data visualisation, extensive data usage and data platforms with complex UIs and intuitive interaction techniques. 

</div>

<div class="alert theme-primary rounded-0 border-0">

I am currently involved in creating a data products studio: [Dataglow Studio](https://dataglow.studio)

</div>

</div>

<div class="d-none sm:d-block">
  <figure class="m-0">
  </figure>
</div>



</header>

<div class="alert rounded-0 border-0">

<div class="p-4">

## Academic 

I'm a journalism and communication licenciate at UPV with postgrado in Data Visualisation by UPF

### Certifications

UPV

UPF

### Publications and others
During my time at [SIRIS Academic](https://sirisacademic.com), I was involved in creating data visualisations and interactive applications to support scientific research:
- [The global map of science according to EU funding](https://www.leidenmadtrics.nl/articles/the-global-map-of-science-according-to-eu-funding)
- [Towards building a monitoring platform for a challenge-oriented smart specialisation with RIS3-MCAT](https://arxiv.org/pdf/2401.10900)

</div>


</div>

<div class="alert theme-primary rounded-0 border-0">

<div class="p-4">

## Professional experience

Escribir algo sobre las empresas para las que he trabajado y añadir el link a la descarga de l curriculum

</div>
</div>

<div class="p-6">

### Process
*Over time, while working on different projects with different people and within different corporate cultures, I discovered that the one constant is the process you follow when facing different projects or project stages.*

</div>

```js
display(processCards(await FileAttachment("../data/process.json").json()));
```
