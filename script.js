// Casa em Ordem — landing: FAQ em acordeão (fecha os outros ao abrir um)
(function () {
  "use strict";
  var items = document.querySelectorAll(".faq details");
  items.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      items.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
