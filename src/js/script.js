// *** LIGHTBOX ***

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox img");

lightboxImage?.addEventListener("click", () => lightbox?.close());

document.body.addEventListener("click", (evt) => {
  if (!(evt.target instanceof HTMLImageElement)) return;

  const fullImage = evt.target.dataset.fullImg;
  if (!fullImage || !lightbox || !lightboxImage) return;

  lightboxImage.src = fullImage;
  lightboxImage.alt = evt.target.alt;
  lightbox.showModal();
});
