import { html } from "npm:htl";

// Same event the workspace listens to (components/workspace.js).
const SELECT_EVENT = "workspace:select";

// Styles live in the project styles (src/styles/components/gallery.css).

/**
 * Masonry of thumbnails whose images open in the page-wide image viewer.
 * The viewer always shows the caption (read from `data-caption`); the thumbnail
 * only shows it when the slide sets `showCaption: true`.
 * A slide with `href` (a work path, e.g. /works/2016-adce) turns the image into a link to that page (with a dark overlay on hover) instead of opening it in the viewer, and the caption stays under it; inside the workspace it selects the page there.
 * @param {{src: string | FileAttachment, alt?: string, caption?: string, showCaption?: boolean, href?: string}[]} slides
 * For local images pass `FileAttachment("path")` as `src` (with a literal path,
 * in the page) so Observable Framework can resolve and copy the file.
 */
export function gallery(slides) {
  slides = slides.map((slide) => ({...slide, src: slide.src?.href ?? slide.src}));

  const root = new URL("../", location.href);
  // The linked image is the link itself (the overlay text comes from the styles), so it does not open the image viewer.
  // It is not a <figure>, which the page shell turns into image viewer triggers.
  const thumbnail = ({ src, alt, caption, showCaption, href }) => {
    const a = html`<a class="gallery-thumbnail-link border" href=${new URL(`.${href}`, root).href} aria-label=${caption ? `Visit portfolio project: ${caption}` : "Visit portfolio project"}>
      <img src=${src} alt=${alt ?? caption ?? ""} loading="lazy" />
    </a>`;
    a.addEventListener("click", (event) => {
      if (self === top || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      top.document.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { path: href, push: true } }));
    });
    return html`<div class="gallery-thumbnail">
      ${a}
      ${showCaption && caption ? html`<div class="gallery-thumbnail-caption">${caption}</div>` : ""}
    </div>`;
  };

  return html`<div class="gallery gallery-grid">${slides.map(
    (slide) => slide.href ? thumbnail(slide) : html`<figure class="gallery-thumbnail m-0 border" data-caption=${slide.caption ?? ""}>
      <img src=${slide.src} alt=${slide.alt ?? slide.caption ?? ""} loading="lazy" />
      ${slide.showCaption && slide.caption ? html`<figcaption class="gallery-thumbnail-caption">${slide.caption}</figcaption>` : ""}
    </figure>`
  )}</div>`;
}
