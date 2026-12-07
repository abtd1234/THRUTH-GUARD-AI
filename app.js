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
// HISTORICAL DOCUMENT VERIFICATION

document.addEventListener("DOMContentLoaded", function () {

  const historyForm = document.getElementById("historyForm");

  if (!historyForm) return;

  historyForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const record = {
      title: document.getElementById("docTitle").value.trim(),
      author: document.getElementById("docAuthor").value.trim(),
      year: document.getElementById("docYear").value,
      claim: document.getElementById("docClaim").value.trim(),
      evidence: document.getElementById("docEvidence").value.trim(),
      date: new Date().toLocaleDateString()
    };

    let records = JSON.parse(
      localStorage.getItem("truthguard_history") || "[]"
    );

    records.push(record);

    localStorage.setItem(
      "truthguard_history",
      JSON.stringify(records)
    );

    displayHistoryRecords();

    historyForm.reset();

    alert("Historical record saved successfully!");
  });

  displayHistoryRecords();
});

function displayHistoryRecords() {

  const container = document.getElementById("historyRecords");

  if (!container) return;

  const records = JSON.parse(
    localStorage.getItem("truthguard_history") || "[]"
  );

  container.innerHTML = "";

  records.forEach(function (record, index) {

    const item = document.createElement("div");

    item.innerHTML = `
      <h3>${escapeHTML(record.title)}</h3>
      <p>Author: ${escapeHTML(record.author)}</p>
      <p>Year: ${escapeHTML(record.year)}</p>
      <p>Claim: ${escapeHTML(record.claim)}</p>
      <p>Evidence: ${escapeHTML(record.evidence)}</p>
      <p>Saved: ${escapeHTML(record.date)}</p>
      <p>Status: Pending Review</p>
      <hr>
    `;

    container.appendChild(item);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char];
  });
}

// BOOK VERIFICATION

document.addEventListener("DOMContentLoaded", function () {
  const bookForm = document.getElementById("bookForm");
  if (!bookForm) return;

  bookForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const record = {
      title: document.getElementById("bookTitle").value.trim(),
      author: document.getElementById("bookAuthor").value.trim(),
      year: document.getElementById("bookYear").value,
      claim: document.getElementById("bookClaim").value.trim(),
      evidence: document.getElementById("bookEvidence").value.trim(),
      date: new Date().toLocaleDateString()
    };

    let records = JSON.parse(
      localStorage.getItem("truthguard_books") || "[]"
    );

    records.push(record);

    localStorage.setItem(
      "truthguard_books",
      JSON.stringify(records)
    );

    displayBookRecords();
    bookForm.reset();

    alert("Book record saved successfully!");
  });

  displayBookRecords();
});

function displayBookRecords() {
  const container = document.getElementById("bookRecords");
  if (!container) return;

  const records = JSON.parse(
    localStorage.getItem("truthguard_books") || "[]"
  );

  container.innerHTML = "";

  records.forEach(function (record) {
    const item = document.createElement("div");

    item.innerHTML = `
      <h3>${escapeHTML(record.title)}</h3>
      <p>Author: ${escapeHTML(record.author)}</p>
      <p>Year: ${escapeHTML(record.year)}</p>
      <p>Claim: ${escapeHTML(record.claim)}</p>
      <p>Evidence: ${escapeHTML(record.evidence)}</p>
      <p>Saved: ${escapeHTML(record.date)}</p>
      <p>Status: Pending Review</p>
      <hr>
    `;

    container.appendChild(item);
  });
}
// SOCIAL MEDIA VERIFICATION

document.addEventListener("DOMContentLoaded", function () {
  const socialForm = document.getElementById("socialForm");
  if (!socialForm) return;

  socialForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const record = {
      platform: document.getElementById("socialPlatform").value,
      url: document.getElementById("socialURL").value.trim(),
      claim: document.getElementById("socialClaim").value.trim(),
      evidence: document.getElementById("socialEvidence").value.trim(),
      date: new Date().toLocaleDateString()
    };

    let records = JSON.parse(
      localStorage.getItem("truthguard_social") || "[]"
    );

    records.push(record);

    localStorage.setItem(
      "truthguard_social",
      JSON.stringify(records)
    );

    displaySocialRecords();
    socialForm.reset();

    alert("Social media record saved successfully!");
  });

  displaySocialRecords();
});

function displaySocialRecords() {
  const container = document.getElementById("socialRecords");
  if (!container) return;

  const records = JSON.parse(
    localStorage.getItem("truthguard_social") || "[]"
  );

  container.innerHTML = "";

  records.forEach(function (record) {
    const item = document.createElement("div");

    item.innerHTML = `
      <h3>${escapeHTML(record.platform)}</h3>
      <p>Post URL: ${escapeHTML(record.url)}</p>
      <p>Claim: ${escapeHTML(record.claim)}</p>
      <p>Evidence: ${escapeHTML(record.evidence)}</p>
      <p>Saved: ${escapeHTML(record.date)}</p>
      <p>Status: Pending Review</p>
      <hr>
    `;

    container.appendChild(item);
  });
}
// NEWS VERIFICATION

document.addEventListener("DOMContentLoaded", function () {
  const newsForm = document.getElementById("newsForm");
  if (!newsForm) return;

  newsForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const record = {
      title: document.getElementById("newsTitle").value.trim(),
      organization: document.getElementById("newsOrganization").value.trim(),
      url: document.getElementById("newsURL").value.trim(),
      claim: document.getElementById("newsClaim").value.trim(),
      evidence: document.getElementById("newsEvidence").value.trim(),
      date: new Date().toLocaleDateString()
    };

    let records = JSON.parse(
      localStorage.getItem("truthguard_news") || "[]"
    );

    records.push(record);

    localStorage.setItem(
      "truthguard_news",
      JSON.stringify(records)
    );

    displayNewsRecords();
    newsForm.reset();

    alert("News record saved successfully!");
  });

  displayNewsRecords();
});

function displayNewsRecords() {
  const container = document.getElementById("newsRecords");
  if (!container) return;

  const records = JSON.parse(
    localStorage.getItem("truthguard_news") || "[]"
  );

  container.innerHTML = "";

  records.forEach(function (record) {
    const item = document.createElement("div");

    item.innerHTML = `
      <h3>${escapeHTML(record.title)}</h3>
      <p>Organization: ${escapeHTML(record.organization)}</p>
      <p>News URL: ${escapeHTML(record.url)}</p>
      <p>Claim: ${escapeHTML(record.claim)}</p>
      <p>Evidence: ${escapeHTML(record.evidence)}</p>
      <p>Saved: ${escapeHTML(record.date)}</p>
      <p>Status: Pending Review</p>
      <hr>
    `;

    container.appendChild(item);
  });
}
// VERIFICATION REPORTS

function refreshReports() {
  const history = JSON.parse(
    localStorage.getItem("truthguard_history") || "[]"
  );

  const books = JSON.parse(
    localStorage.getItem("truthguard_books") || "[]"
  );

  const social = JSON.parse(
    localStorage.getItem("truthguard_social") || "[]"
  );

  const news = JSON.parse(
    localStorage.getItem("truthguard_news") || "[]"
  );

  document.getElementById("historyCount").textContent = history.length;
  document.getElementById("bookCount").textContent = books.length;
  document.getElementById("socialCount").textContent = social.length;
  document.getElementById("newsCount").textContent = news.length;

  const total = history.length + books.length + social.length + news.length;

  document.getElementById("totalCount").textContent = total;

  const container = document.getElementById("reportRecords");
  container.innerHTML = "";

  const allRecords = [
    ...history.map(r => ({...r, category: "Historical Document"})),
    ...books.map(r => ({...r, category: "Book"})),
    ...social.map(r => ({...r, category: "Social Media"})),
    ...news.map(r => ({...r, category: "News"}))
  ];

  allRecords.forEach(record => {
    const item = document.createElement("div");

    item.innerHTML = `
      <h3>${escapeHTML(record.category)}</h3>
      <p>${escapeHTML(record.title || record.claim || "")}</p>
      <p>Status: Pending Review</p>
      <hr>
    `;

    container.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  refreshReports();
});
