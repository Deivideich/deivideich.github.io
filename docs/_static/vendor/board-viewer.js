// Swaps the still image for a 3D model, only when the reader asks for it.
(() => {
  const base = document.currentScript.src.replace(/vendor\/.*$/, "");
  const button = document.getElementById("view-3d");
  const image = document.querySelector("figure.board-3d img");
  if (!button || !image) return;
  button.hidden = false;
  button.addEventListener("click", () => {
    button.disabled = true;
    button.textContent = "Loading…";
    const fail = () => { button.disabled = false; button.textContent = "Couldn't load. Try again"; };
    self.ModelViewerElement = self.ModelViewerElement || {};
    self.ModelViewerElement.meshoptDecoderLocation = base + "vendor/meshopt_decoder.js";
    import(base + "vendor/model-viewer.min.js").then(() => {
      const viewer = document.createElement("model-viewer");
      const set = (o) => Object.entries(o).forEach(([k, v]) => viewer.setAttribute(k, v));
      set({
        src: base + "models/stepper-module-rev-c.glb", alt: image.alt + ". Drag to rotate.",
        "camera-controls": "", "touch-action": "pan-y", "camera-orbit": "20deg 45deg 82%",
        "min-camera-orbit": "auto 0deg auto", "max-camera-orbit": "auto 180deg auto",
        "loading": "eager", "shadow-intensity": "0", "interaction-prompt": "none", "environment-image": "neutral",
      });
      viewer.setAttribute("poster", image.src);
      const hint = document.createElement("p");
      hint.className = "viewer-hint";
      hint.textContent = "Drag to rotate, scroll or pinch to zoom.";
      viewer.addEventListener("load", () => { button.replaceWith(hint); viewer.focus(); }, { once: true });
      viewer.addEventListener("error", () => { viewer.replaceWith(image); fail(); }, { once: true });
      image.replaceWith(viewer);
    }).catch(fail);
  });
})();
