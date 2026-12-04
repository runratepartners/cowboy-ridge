// Cowboy Ridge project photos. To add a project: add an entry here.
// Home page shows the tiles in index.html; work.html lists every project.
window.CR_PROJECTS = {
  lighting: { title: "Backyard lighting", photos: [
    ["img/light-boulder.webp", "Boulder accent lighting"],
    ["img/light-patio.webp", "Seating area lighting"],
    ["img/light-firepit.webp", "Patio and path lights"]
  ]},
  path: { title: "Flagstone path, day & night", photos: [
    ["img/flagstone.webp", "Flagstone path by day"],
    ["img/light-path.webp", "Same path lit at night"]
  ]},
  sod: { title: "New sod + sprinklers", photos: [
    ["img/sod-sprinkler.webp", "Sprinklers running on new sod"],
    ["img/new-sod.webp", "Finished backyard lawn"],
    ["img/backyard-sod.webp", "Backyard sod install"]
  ]},
  pavers: { title: "Paver walkway", photos: [
    ["img/pavers.webp", "Paver walkway beside the house"]
  ]},
  rock: { title: "Corner rock bed", photos: [
    ["img/rock-bed.webp", "Corner rock bed with steel edging"]
  ]},
  front: { title: "Front yard refresh", photos: [
    ["img/front-yard.webp", "Front yard lawn and beds"],
    ["img/side-path.webp", "Front walk and lawn"]
  ]},
  tree: { title: "Tree planting", photos: [
    ["img/tree.webp", "New tree with a mulch ring"]
  ]},
  evening: { title: "Backyard at dusk", photos: [
    ["img/hero.webp", "Lawn and landscape lights at dusk"]
  ]}
};

(function () {
  var lb = document.getElementById("lb");
  if (!lb) return;
  var img = document.getElementById("lbimg"), cap = document.getElementById("lbcap");
  var list = [], i = 0;
  function show() {
    img.src = list[i][0]; img.alt = list[i][1];
    cap.textContent = list[i][1] + "  (" + (i + 1) + " of " + list.length + ")";
    var many = list.length > 1;
    document.getElementById("lbprev").style.visibility = many ? "visible" : "hidden";
    document.getElementById("lbnext").style.visibility = many ? "visible" : "hidden";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-proj]");
    if (!b) return;
    var p = window.CR_PROJECTS[b.getAttribute("data-proj")];
    if (!p) return;
    list = p.photos; i = 0; show();
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
  });
  document.getElementById("lbprev").onclick = function () { i = (i - 1 + list.length) % list.length; show(); };
  document.getElementById("lbnext").onclick = function () { i = (i + 1) % list.length; show(); };
  document.getElementById("lbclose").onclick = function () { lb.close ? lb.close() : lb.removeAttribute("open"); };
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("inner")) lb.close(); });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") document.getElementById("lbnext").click();
    if (e.key === "ArrowLeft") document.getElementById("lbprev").click();
  });
})();
