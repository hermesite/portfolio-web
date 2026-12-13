import { html } from "npm:htl";

// Styles live in the project styles (src/styles/components/gallery.css).

/**
 * Masonry of thumbnails whose images open in the page-wide image viewer.
 * The viewer always shows the caption (read from `data-caption`); the thumbnail
 * only shows it when the slide sets `showCaption: true`.
 * @param {{src: string | FileAttachment, alt?: string, caption?: string, showCaption?: boolean}[]} slides
 * For local images pass `FileAttachment("path")` as `src` (with a literal path,
 * in the page) so Observable Framework can resolve and copy the file.
 */
export function gallery(slides) {
  slides = slides.map((slide) => ({...slide, src: slide.src?.href ?? slide.src}));

  return html`<div class="gallery gallery-grid">${slides.map(
    ({ src, alt, caption, showCaption }) => html`<figure class="gallery-thumbnail m-0" data-caption=${caption ?? ""}>
      <img src=${src} alt=${alt ?? caption ?? ""} loading="lazy" />
      ${showCaption && caption ? html`<figcaption class="gallery-thumbnail-caption">${caption}</figcaption>` : ""}
    </figure>`
  )}</div>`;
}
