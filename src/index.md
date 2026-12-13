---
title: "Hermes Carretero - Personal site"
---

<div class="workspace">

<div class="workspace-topbar bg-inverse fg-white">
  <a class="workspace-topbar-title" href="./">Hermes Carretero</a>
  <button id="workspace-toggle" class="workspace-toggle" type="button" aria-expanded="false" aria-label="Open menu"><span aria-hidden="true"></span></button>
</div>

```js
import {workspaceToggle} from "./components/workspace.js";

workspaceToggle();
```

<section class="workspace-pane workspace-about bg-secondary">

<!-- <span class="d-block text-uppercase p-6 mb-0 bg-secondary fg-white">hermesite.net</span> -->

<div class="d-none md:d-block">
  <figure class="m-0">
    <img class="d-block mx-auto img-fluid" src="images/profile.jpeg" alt="Hermes Carretero" loading="lazy" />
  </figure>
</div>


<header class="p-6 d-none md:d-block bg-4">

## Hermes Carretero

<small class="d-block text-uppercase">Personal portfolio</small>

*I specialise in building data-based products from definition to delivery.*

</header>

<div class="bg-white">

```js
import {workspaceHome} from "./components/workspace.js";

display(workspaceHome());
```

</div>

<div class="p-4 d-none md:d-block mt-auto">

```js
import {stack} from "/components/stack.js";
display(stack({
  social: ["linkedin", "github"],
}));
```

</div>

</section>

<nav class="workspace-pane workspace-menu" aria-label="Works">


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
