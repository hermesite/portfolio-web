import { html } from "npm:htl";
import { breadcrumb } from "./breadcrumb.js";
import { pages } from "./pages.js";

// Styles live in the project styles (src/styles/components/workspace.css).
const FRAME = "workspace-stage";
const HOME = { name: "Hello!", path: "/sections/presentation" };
const SMALL_SCREEN = "(max-width: 1023.98px)";
// Fired on the document when a page is picked, so the menu and the stage breadcrumb stay in sync.
const SELECT_EVENT = "workspace:select";

const arrow = () => html`<span class="workspace-menu-arrow flex-shrink-0" aria-hidden="true"></span>`;
const url = (path) => new URL(`.${path}`, document.baseURI).href;
const select = (path) => document.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { path } }));

// Each page has a shareable deep link to the workspace: /#<slug>, where the slug is the last segment of its path.
const slug = (path) => path.split("/").pop();
const allPages = () => [HOME, ...pages.flatMap((group) => group.pages)];
const pathFromHash = () => allPages().find((page) => slug(page.path) === decodeURIComponent(location.hash.slice(1)))?.path ?? HOME.path;
const updateHash = (path) => history.replaceState(null, "", path === HOME.path ? location.pathname + location.search : `#${slug(path)}`);

/** Breadcrumb trail (Home > Category > Page) for a path. */
function trail(path) {
  const home = { name: "Home", href: url(HOME.path), target: FRAME };
  for (const group of pages) {
    const page = group.pages.find((page) => page.path === path);
    if (page) return [home, { name: group.name }, { name: page.name }];
  }
  return [home];
}

/** Keeps the active state of the links under `root` in sync with the selected page, and loads them into the stage. */
function track(root) {
  const links = [...root.querySelectorAll("a[data-path]")];
  const activate = (path) => {
    for (const link of links) {
      const active = link.dataset.path === path;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  };
  activate(pathFromHash());

  // Also covers navigation started from the breadcrumb or another group of links.
  document.addEventListener(SELECT_EVENT, (event) => activate(event.detail.path));

  root.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-path]");
    if (!link) return;
    select(link.dataset.path);
    // Panels are stacked on small screens, so bring the stage into view.
    if (matchMedia(SMALL_SCREEN).matches) document.getElementById(FRAME)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  return root;
}

/** Link that brings back the default content in the stage; it lives in the about pane. */
export function workspaceHome() {
  return track(html`<div class="workspace-home">
    <a class="workspace-home-link d-inline-flex align-items-center gap-3 fs-lg" href=${url(HOME.path)} target=${FRAME} data-path=${HOME.path}>
      <span>${HOME.name}</span>
      ${arrow()}
    </a>
  </div>`);
}

/**
 * Menu of pages grouped by category, always expanded. Links load into the
 * stage iframe.
 * @param {{name: string, pages: {name: string, path: string, lead?: string}[]}[]} pages
 */
export function workspaceMenu(pages) {
  return track(html`<div class="workspace-menu-list">${pages.map(
    ({ name, pages }) => html`<section>
      ${name ? html`<h2 class="h6 fw-normal text-uppercase px-5 pt-5 mb-3">${name}</h2>` : null}
      <div class="list-group list-group-flush border-0">${pages.map(
        (page) => html`<a class="list-group-item list-group-item-action d-flex align-items-center justify-content-between gap-3 fs-lg py-5" href=${url(page.path)} target=${FRAME} data-path=${page.path}>
          <span class="workspace-menu-item-copy">
            <span class="d-block">${page.name}</span>
            ${page.lead ? html`<span class="d-block fs-sm fw-normal mt-1">${page.lead}</span>` : null}
          </span>
          ${arrow()}
        </a>`
      )}</div>
    </section>`
  )}</div>`);
}

/** Stage that presents the home page as a window and work pages in the regular content pane. */
export function workspaceStage() {
  const initial = pathFromHash();
  const bar = html`<div class="workspace-stage-bar p-4"></div>`;
  let returnPath = pages[0]?.pages[0]?.path ?? HOME.path;
  const render = (path) => {
    if (path !== HOME.path) returnPath = path;
    const close = html`<a class="workspace-stage-close" href=${url(returnPath)} target=${FRAME} aria-label="Close presentation window">Close</a>`;
    close.addEventListener("click", () => select(returnPath));
    bar.replaceChildren(breadcrumb(trail(path)));
    if (path === HOME.path) bar.append(close);
    // The Home breadcrumb navigates the iframe itself; keep the surrounding UI in sync.
    bar.querySelector(".breadcrumb a")?.addEventListener("click", () => select(HOME.path));
  };
  render(initial);
  document.addEventListener(SELECT_EVENT, (event) => {
    render(event.detail.path);
    updateHash(event.detail.path);
  });

  const isPresentation = (path) => path === HOME.path;
  const stage = html`<div class=${`workspace-stage-content${isPresentation(initial) ? " is-presentation" : ""}`}>${bar}<iframe id=${FRAME} name=${FRAME} class="workspace-stage-frame" src=${url(initial)} title="Selected content"></iframe></div>`;
  document.addEventListener(SELECT_EVENT, (event) => {
    stage.classList.toggle("is-presentation", isPresentation(event.detail.path));
  });

  // A deep link pasted or navigated to while the workspace is already open.
  addEventListener("hashchange", () => {
    const path = pathFromHash();
    stage.querySelector("iframe").src = url(path);
    select(path);
  });
  return stage;
}
