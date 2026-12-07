let currentLanguage = "en";

// NAVIGATION
function showSection(sectionId) {
  const sections = document.querySelectorAll(".section");

  sections.forEach(section => {
    section.classList.add("hidden");
  });

  const target = document.getElementById(sectionId);

  if (target) {
    target.classList.remove("hidden");
  } else {
    alert("Section not found: " + sectionId);
  }
}

// LANGUAGE SWITCHING
function changeLanguage() {
  const english = document.querySelectorAll(".en");
  const amharic = document.querySelectorAll(".am");

  if (currentLanguage === "en") {
    currentLanguage = "am";
  } else {
    currentLanguage = "en";
  }

  english.forEach(item => {
    item.classList.toggle("hidden", currentLanguage !== "en");
  });

  amharic.forEach(item => {
    item.classList.toggle("hidden", currentLanguage !== "am");
  });

  document.documentElement.lang = currentLanguage;
}
