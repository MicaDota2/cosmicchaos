(function () {
  var input = document.getElementById("heroFilter");
  if (!input) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-hero-card]"));
  var count = document.getElementById("heroFilterCount");
  function apply() {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var hit = !q || card.getAttribute("data-search").toLowerCase().indexOf(q) !== -1;
      card.style.display = hit ? "" : "none";
      if (hit) shown += 1;
    });
    if (count) count.textContent = shown + " / " + cards.length;
  }
  input.addEventListener("input", apply);
  apply();
})();
