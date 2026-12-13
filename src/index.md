---
title: "Hermes Carretero - Personal site"
---

<div class="workspace">

<div class="workspace-topbar bg-inverse fg-white">
  <a class="workspace-topbar-title fs-lg" href="./">Hermes Carretero | <span class="fw-normal">Personal portfolio</span></a>
  <button id="workspace-toggle" class="workspace-toggle" type="button" aria-expanded="false" aria-label="Open menu"><span aria-hidden="true"></span></button>
</div>

```js
import {workspaceToggle} from "./components/workspace.js";

workspaceToggle();
```

<section class="workspace-pane workspace-about bg-2">

<!-- <span class="d-block text-uppercase p-6 mb-0 bg-secondary fg-white">hermesite.net</span> -->

<div class="d-none md:d-block">
  <figure class="m-0">
    <img class="d-block mx-auto img-fluid" src="images/profile.jpeg" alt="Hermes Carretero" loading="lazy" />
  </figure>
</div>

<header class="p-6 d-none md:d-block bg-1">

## Hermes Carretero

<small class="d-block text-uppercase">Personal portfolio</small>

*UX & UI software developer specialised in data visualisation and interaction techniques*

<div class="">

```js
import {stack} from "/components/stack.js";
display(stack({
  social: ["linkedin", "github"],
}));
```
</div>

</header>

<div class="">

```js
import {workspaceHome} from "./components/workspace.js";

display(workspaceHome());
```

</div>

</section>

<nav class="workspace-pane workspace-menu bg-2" aria-label="Works">


```js
import {pages} from "./components/pages.js";
import {workspaceMenu} from "./components/workspace.js";

display(workspaceMenu(pages));
```

</nav>

<section class="workspace-pane workspace-stage" aria-label="Content">

```js
import {workspaceStage} from "./components/workspace.js";

display(workspaceStage());
```

</section>

</div>
