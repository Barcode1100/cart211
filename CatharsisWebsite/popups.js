document.querySelectorAll(".popup[data-delay]").forEach(function (box) {
  setTimeout(function () { box.hidden = false; }, Number(box.dataset.delay) * 1000);
});


document.querySelectorAll("[data-close]").forEach(function (btn) {
  btn.addEventListener("click", function () { btn.closest(".popup").hidden = true; });
});