const yearInCalifornia = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  timeZone: "America/Los_Angeles",
}).format(new Date());

if (Number(yearInCalifornia) >= 2028) {
  document.getElementById("copyright-year").textContent = yearInCalifornia;
}
