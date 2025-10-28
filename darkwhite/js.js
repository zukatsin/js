var icon = document.getElementById("icon");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
  icon.src = "sun.png";
} else {
  document.body.classList.remove("dark-theme");
  icon.src = "moon.png";
}

icon.onclick = function() {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    icon.src = "sun.png";
    localStorage.setItem("theme", "dark");
  } else {
    icon.src = "moon.png";
    localStorage.setItem("theme", "light");
  } 
};
