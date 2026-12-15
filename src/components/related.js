import { html } from "npm:htl";
import { catalog } from "./catalog.js";
import { pages } from "./pages.js";

// Disciplines weigh more than tools: nearly every work shares HTML, CSS and JavaScript.
const DISCIPLINE_WEIGHT = 3;
// Same event the workspace listens to (components/workspace.js).
const SELECT_EVENT = "workspace:select";

const works = pages.flatMap((group) => group.pages);
const shared = (a = [], b = []) => a.filter((id) => b.includes(id));

/**
 * List of the two works closest to the current one, by shared disciplines first and tools second.
 * Ties keep the order of the menu. Inside the workspace the links select the page there.
 * @param {string} [path] work path (e.g. /works/2016-adce); defaults to the current page
 */
export function related(path = location.pathname.replace(/(\.html|\/)$/, "")) {
  const current = works.find((work) => path.endsWith(work.path));
  if (!current) return null;

  const root = new URL("../", location.href);
  const matches = works
    .filter((work) => work !== current)
    .map((work) => {
      const disciplines = shared(current.disciplines, work.disciplines);
      const tools = shared(current.tools, work.tools);
      return { work, disciplines, score: disciplines.length * DISCIPLINE_WEIGHT + tools.length };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
  if (!matches.length) return null;

  const list = html`<div class="card-group">${matches.map(({ work, disciplines }) => {
    const link = html`<div class="card rounded-0">
      <div class="card-body">
      <h4 class="card-title">${work.name}</h4>
      ${disciplines.length ? html`<span class="d-block fs-sm fw-normal mt-1">${disciplines.map((id) => catalog.disciplines[id]?.label ?? id).join(" · ")}</span>` : null}
      </div>
      <div class="card-footer">
        <a class="card-link" href=${new URL(`.${work.path}`, root).href}>View project</a>
      </div>
    </div>`;
    link.addEventListener("click", (event) => {
      if (self === top || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      top.document.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { path: work.path, push: true } }));
    });
    return link;
  })}</div>`;

  return html`<section class="related-projects p-6 border-top contains-inline" aria-labelledby="related-projects-title">
    <h3 id="related-projects-title">Related projects</h3>
    ${list}
  </section>`;
}
