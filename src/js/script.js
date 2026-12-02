// *** LIGHTBOX ***

const lightBox = document.querySelector("#lightbox");
const img = document.querySelector("#lightbox img");

img?.addEventListener("click", () => lightBox?.close());

document.body.addEventListener("click", (evt) => {
  if (!(evt.target instanceof HTMLImageElement) || !evt.target.matches("[data-full-img]")) return;

  const fullImage = evt.target.dataset.fullImg;
  if (!fullImage || !img || !lightBox) return;

  img.src = fullImage;
  img.alt = evt.target.alt;
  lightBox.showModal();
});
