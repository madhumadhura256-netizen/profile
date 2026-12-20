$(function () {
  // Fade cards in one after another
  $(".card").hide().each(function (i) { $(this).delay(150 * i).fadeIn(500); });

  // Highlight current page in the navbar
  var page = location.pathname.split("/").pop() || "index.html";
  $("nav a[href='" + page + "']").addClass("active");

  // Dark / light toggle (remembered)
  if (localStorage.getItem("dark") === "1") $("body").addClass("dark");
  $("#theme").click(function () {
    $("body").toggleClass("dark");
    localStorage.setItem("dark", $("body").hasClass("dark") ? "1" : "0");
  });

  // Click a project to expand or collapse its details
  $(".project h3").click(function () { $(this).next(".details").slideToggle(); });
});
