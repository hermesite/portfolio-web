import {ScrollSpy} from "npm:bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";

const lightbox = document.createElement("dialog");
lightbox.className = "image-lightbox";
lightbox.setAttribute("aria-label", "Image preview");

const closeLightbox = document.createElement("button");
closeLightbox.className = "image-lightbox-close";
closeLightbox.type = "button";
closeLightbox.setAttribute("aria-label", "Close image preview");
closeLightbox.textContent = "\u00d7";

const lightboxFigure = document.createElement("figure");
const lightboxImage = document.createElement("img");
const lightboxCaption = document.createElement("figcaption");
const previousImage = document.createElement("button");
previousImage.className = "image-lightbox-arrow image-lightbox-previous";
previousImage.type = "button";
previousImage.setAttribute("aria-label", "Previous gallery image");
previousImage.textContent = "\u2039";
const nextImage = document.createElement("button");
nextImage.className = "image-lightbox-arrow image-lightbox-next";
nextImage.type = "button";
nextImage.setAttribute("aria-label", "Next gallery image");
nextImage.textContent = "\u203a";
lightboxFigure.append(lightboxImage, lightboxCaption);
lightbox.append(closeLightbox, previousImage, nextImage, lightboxFigure);
document.body.append(lightbox);

let galleryImages = [];
let galleryIndex = -1;

function enableFigureImage(image) {
  if (image.closest(".image-lightbox, .image-lightbox-trigger")) return;

  const trigger = document.createElement("button");
  trigger.className = "image-lightbox-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-label", `Open ${image.alt || "image"} in image viewer`);
  image.replaceWith(trigger);
  trigger.append(image);
}

const enableFigureImages = (root = document) => {
  for (const image of root.querySelectorAll("figure img")) enableFigureImage(image);
};

enableFigureImages();
new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (!(node instanceof Element)) continue;
      enableFigureImageIfNeeded(node);
      enableFigureImages(node);
    }
  }
}).observe(document.querySelector("#observablehq-main"), {childList: true, subtree: true});

function enableFigureImageIfNeeded(node) {
  if (node.matches?.("figure img")) enableFigureImage(node);
}

function showImage(trigger) {
  const image = trigger.querySelector("img");
  const figure = trigger.closest("figure");
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = figure?.dataset.caption ?? figure?.querySelector("figcaption")?.textContent.trim() ?? "";
}

function showGalleryImage(offset) {
  if (!galleryImages.length) return;
  galleryIndex = (galleryIndex + offset + galleryImages.length) % galleryImages.length;
  showImage(galleryImages[galleryIndex]);
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const trigger = event.target.closest(".image-lightbox-trigger");
  if (!trigger) return;

  const gallery = trigger.closest(".gallery");
  galleryImages = gallery ? [...gallery.querySelectorAll(".image-lightbox-trigger")] : [];
  galleryIndex = galleryImages.indexOf(trigger);
  lightbox.classList.toggle("has-gallery-navigation", galleryImages.length > 1);
  showImage(trigger);
  lightbox.showModal();
});

closeLightbox.addEventListener("click", () => lightbox.close());
previousImage.addEventListener("click", () => showGalleryImage(-1));
nextImage.addEventListener("click", () => showGalleryImage(1));
lightbox.addEventListener("keydown", (event) => {
  if (!galleryImages.length) return;
  if (event.key === "ArrowLeft") showGalleryImage(-1);
  else if (event.key === "ArrowRight") showGalleryImage(1);
  else return;
  event.preventDefault();
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

// Mark the navbar link of the current page.
const here = location.pathname.replace(/(\.html|\/)$/, "") || "/index";
for (const link of document.querySelectorAll("#observablehq-header a[href]")) {
  const path = new URL(link.href).pathname.replace(/(\.html|\/)$/, "") || "/index";
  if (path !== here) continue;
  link.classList.add("active");
  link.setAttribute("aria-current", "page");
  link.closest(".nav-item")?.querySelector("[data-bs-toggle=menu]")?.classList.add("active");
}

// Highlight the table of contents link of the section being read.
if (document.querySelector("#observablehq-toc")) {
  new ScrollSpy(document.body, {target: "#observablehq-toc", topMargin: "96px"});
}
