import { html } from "npm:htl";
import { pages } from "./pages.js";

// Styles live in the project styles (src/styles/components/workspace.css).
const FRAME = "workspace-stage";
const HOME = { name: "Presentation", path: "/sections/presentation" };
const RESUME = { name: "Resume", path: "/sections/resume" };
const WORKS = { name: "Works" };
const TITLE = document.title.split(" | ").pop();
// Fired on the document when a page is picked, so the menus, the stage and the address bar stay in sync.
const SELECT_EVENT = "workspace:select";
// Class on the workspace while the menus are open on small screens.
const MENU_OPEN = "is-menu-open";

const arrow = () => html`<span class="workspace-menu-arrow flex-shrink-0" aria-hidden="true"></span>`;
// The address bar changes with the selected page, so the root is captured before that happens.
const ROOT = new URL(".", document.baseURI);
const url = (path) => new URL(`.${path}`, ROOT).href;
// Last work page shown in the content pane; the Works link goes back to it.
let lastWork = pages[0]?.pages[0]?.path ?? HOME.path;
const select = (path, push = true) => document.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { path, push } }));

// Each page has its own shareable URL (its path, e.g. /works/2016-adce) that opens the workspace with the page selected.
// Opening one directly lands on the page itself, which sends it to the workspace as /?open=<path> (see the config head).
const slug = (path) => path.split("/").pop();
const clean = (pathname) => pathname.replace(/(\.html|\/)$/, "");
const allPages = () => [HOME, RESUME, ...pages.flatMap((group) => group.pages)];
// The presentation and the resume open as a window over the menu; the rest of the pages use the regular content pane.
const isWindow = (path) => path === HOME.path || path === RESUME.path;
const pathFromLocation = () => {
  const find = (match) => allPages().find(match)?.path;
  const open = new URLSearchParams(location.search).get("open");
  return find((page) => clean(new URL(url(page.path)).pathname) === clean(location.pathname))
    ?? find((page) => page.path === open)
    // Previous deep links: /#<slug>.
    ?? find((page) => slug(page.path) === decodeURIComponent(location.hash.slice(1)))
    ?? HOME.path;
};
// Clicks with a modifier keep the browser behaviour (new tab), which opens the page's own URL.
const plainClick = (event) => !(event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
const titleOf = (path) => allPages().find((page) => page.path === path)?.name;

/** Keeps the active state of the links under `root` in sync with the selected page, and loads them into the stage. */
function track(root) {
  const links = [...root.querySelectorAll("a[data-path], a[data-works]")];
  const activate = (path) => {
    for (const link of links) {
      // The Works link stays active while no window is open.
      const active = "works" in link.dataset ? !isWindow(path) : link.dataset.path === path;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  };
  activate(pathFromLocation());

  // Also covers navigation started from another group of links or the browser history.
  document.addEventListener(SELECT_EVENT, (event) => activate(event.detail.path));

  root.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-path], a[data-works]");
    if (!link || plainClick(event) === false) return;
    event.preventDefault();
    // The Works link closes the window by bringing back the last work page.
    select("works" in link.dataset ? lastWork : link.dataset.path);
  });
  return root;
}

/** List-group link to a page that loads into the stage; shared by the home links and the menu. */
const item = (page) => html`<a class="list-group-item list-group-item-action d-flex align-items-center justify-content-between gap-3 fs-lg py-5" href=${url(page.path ?? lastWork)} data-path=${page.path} data-works=${page.path ? null : ""}>
  <span class="workspace-menu-item-copy">
    <span class="d-block">${page.name}</span>
    ${page.lead ? html`<span class="d-block fs-sm fw-normal mt-1">${page.lead}</span>` : null}
  </span>
  ${arrow()}
</a>`;

/** Links to the presentation (default stage content), the resume and the works; they live in the about pane. */
export function workspaceHome() {
  return track(html`<div class="workspace-home workspace-menu-list">
    <section>
      <div class="list-group list-group-flush theme-secondary fw-semibold text-uppercase">${[HOME, RESUME, WORKS].map(item)}</div>
    </section>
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
      <div class="list-group list-group-flush theme-secondary">${pages.map(item)}</div>
    </section>`
  )}</div>`);
}

/** Stage that presents the presentation and resume pages as a window and work pages in the regular content pane. */
export function workspaceStage() {
  const initial = pathFromLocation();
  // Pages opened through a shared URL (or an old /#<slug> link) get their own address.
  if (location.search || location.hash) history.replaceState(null, "", url(initial));

  if (!isWindow(initial)) lastWork = initial;

  const frame = html`<iframe id=${FRAME} name=${FRAME} class="workspace-stage-frame" src=${url(initial)} title="Selected content"></iframe>`;
  const stage = html`<div class=${`workspace-stage-content${isWindow(initial) ? " is-window" : ""}`}>${frame}</div>`;
  document.addEventListener(SELECT_EVENT, ({ detail: { path, push } }) => {
    if (!isWindow(path)) lastWork = path;
    stage.classList.toggle("is-window", isWindow(path));
    document.title = `${titleOf(path)} | ${TITLE}`;
    // Replaces the frame's entry, so each selection adds a single entry to the history.
    if (frame.contentWindow.location.href !== url(path)) frame.contentWindow.location.replace(url(path));
    if (push && location.href !== url(path)) history.pushState(null, "", url(path));
  });
  if (initial !== HOME.path || location.pathname !== ROOT.pathname) document.title = `${titleOf(initial)} | ${TITLE}`;

  // Back and forward buttons.
  addEventListener("popstate", () => {
    select(pathFromLocation(), false);
  });
  return stage;
}

/** Top bar of the small screens: the toggle that collapses the about pane and the menu. It starts closed and closes when a page is picked. */
export function workspaceToggle() {
  const workspace = document.querySelector(".workspace");
  const button = document.getElementById("workspace-toggle");
  const set = (open) => {
    workspace.classList.toggle(MENU_OPEN, open);
    button.setAttribute("aria-expanded", open);
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) scrollTo(0, 0);
  };
  const title = workspace.querySelector(".workspace-topbar-title");
  title.href = ROOT.href;
  title.addEventListener("click", (event) => {
    if (!plainClick(event)) return;
    event.preventDefault();
    select(HOME.path);
  });
  button.addEventListener("click", () => set(!workspace.classList.contains(MENU_OPEN)));
  document.addEventListener(SELECT_EVENT, () => set(false));
  addEventListener("keydown", (event) => event.key === "Escape" && set(false));
}
