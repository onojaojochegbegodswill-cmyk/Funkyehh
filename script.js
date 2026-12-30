$(document).ready(function () {
  setInterval(() => {
    if (window.scrollY >= 15) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }
  }, 10);

  setInterval(() => {
    $(".reveal").each(function () {
      let position = $(this).offset().top;
      let scroll = $(window).scrollTop();
      let screen = $(window).height();

      if (scroll + screen > position + 25) {
        $(this).addClass("active");
      }
    });
  }, 200);
});
