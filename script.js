$(document).ready(function () {
  setInterval(() => {
    if (window.scrollY >= 15) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }
  }, 10);
});
