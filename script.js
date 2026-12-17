const title = document.querySelector(".title");
title.addEventListener("click", () => {
  title.classList.remove("beat");
  void title.offsetWidth;
  title.classList.add("beat");
});
title.addEventListener("animationend", () => title.classList.remove("beat"));
