---
title: "Hermes Carretero - Personal site"
---

<div class="workspace">

<section class="workspace-pane workspace-about bg-inverse fg-white">

<header class="">

# Hermes Carretero


I specialise in building data-based products from definition to delivery. 
</header>


```js
import {workspaceHome} from "./components/workspace.js";

display(workspaceHome());
```


<div class="d-block p-6 w-100"></div>


```js
import {stack} from "/components/stack.js";
display(stack({
  social: ["linkedin", "github"],
}));
```



```js
const {html: footerHtml} = await FileAttachment("data/footer.json").json();
display(Object.assign(document.createElement("footer"), {className: "workspace-about-footer mt-4 small", innerHTML: footerHtml}));
```

</section>

<nav class="workspace-pane workspace-menu theme-secondary bg-3" aria-label="Works">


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

<style>
  header p {
    margin-top: 2rem;  
    font-size: 1.5rem;
  }

  header .stack-group {
    margin-top: 1rem;
  }
</style>