(function () {
  var root = document.documentElement, btn = document.getElementById("langBtn");
  var titles = { en: root.getAttribute("data-title-en"), ar: root.getAttribute("data-title-ar") };
  function setLang(l) {
    root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr";
    btn.textContent = l === "ar" ? "English" : "العربية";
    if (titles[l]) document.title = titles[l];
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  var initial = new URLSearchParams(location.search).get("lang");
  if (!initial) { try { initial = localStorage.getItem("lang"); } catch (e) {} }
  setLang(initial === "ar" ? "ar" : "en");
  btn.addEventListener("click", function () { setLang(root.lang === "ar" ? "en" : "ar"); });
})();
