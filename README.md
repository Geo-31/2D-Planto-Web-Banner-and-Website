# Planto – 2D Animation Final Project (Group 12)

Landing page for **Planto**, with the Adobe Animate banner embedded via `<iframe>`.

## Folder structure
```
index.html          landing page
css/style.css       styles
js/script.js        interactions (banner scaling, filters, form, nav)
banner/             <-- Adobe Animate HTML5 Canvas export goes here
source/planto_g12.fla
assets/  screenshots/  presentation/
```

## 1) Export the banner (important)
1. Open `source/planto_g12.fla` in Animate (File > Publish Settings > HTML5 Canvas).
2. Set the output HTML to `banner/planto_g12.html` (the JS and `images/` folder must land in `banner/` too).
3. Publish. This replaces the placeholder in `banner/`.

## 2) Add the click button in Animate
1. Convert your CTA artwork to a **Button** symbol, give it the instance name `cta_btn`.
2. On a new layer "Actions", frame 1 (or the last frame), open Actions (F9) and paste:

```js
var _this = this;
this.cta_btn.cursor = "pointer";
this.cta_btn.addEventListener("click", function () {
  // scroll the landing page to the order form
  if (window.parent && window.parent.plantoGoToOrder) {
    window.parent.plantoGoToOrder();
  }
});
```
3. If you want the banner to stop at the end, add `this.stop();` on the last frame.
Test by opening `index.html` through a local server (e.g. VS Code Live Server).

## 3) Deploy with GitHub Pages
1. Create a GitHub repo, upload everything in this folder (keep `index.html` at the root).
2. Settings > Pages > Source: **Deploy from a branch** > `main` / `(root)` > Save.
3. Your site will be at `https://<username>.github.io/<repo>/` after about a minute.
