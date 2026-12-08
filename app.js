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
// ======================================
// TRUTHGUARD AI - ADMIN VERIFICATION
// ======================================

const adminCollections = [
  {
    name: "Historical Document",
    key: "truthguard_history"
  },
  {
    name: "Book",
    key: "truthguard_books"
  },
  {
    name: "Social Media",
    key: "truthguard_social"
  },
  {
    name: "News",
    key: "truthguard_news"
  }
];

// Prepare records for admin review
function prepareAdminRecords() {

  adminCollections.forEach(collection => {

    let records = JSON.parse(
      localStorage.getItem(collection.key) || "[]"
    );

    let changed = false;

    records.forEach((record, index) => {

      if (!record.id) {
        record.id = Date.now() + "-" + index + "-" +
          Math.random().toString(36).slice(2, 8);
        changed = true;
      }

      if (!record.status) {
        record.status = "Pending Review";
        changed = true;
      }

    });

    if (changed) {
      localStorage.setItem(
        collection.key,
        JSON.stringify(records)
      );
    }

  });
}

// Load admin records
function loadAdminRecords() {

  prepareAdminRecords();

  const container = document.getElementById("adminRecords");

  if (!container) return;

  container.innerHTML = "";

  let pending = 0;
  let approved = 0;
  let rejected = 0;

  adminCollections.forEach(collection => {

    const records = JSON.parse(
      localStorage.getItem(collection.key) || "[]"
    );

    records.forEach(record => {

      if (record.status === "Pending Review") pending++;
      if (record.status === "Approved") approved++;
      if (record.status === "Rejected") rejected++;

      const card = document.createElement("div");

      card.style.border = "1px solid #ccc";
      card.style.padding = "15px";
      card.style.margin = "12px 0";
      card.style.borderRadius = "8px";

      const title = document.createElement("h3");
      title.textContent = collection.name;

      const details = document.createElement("p");
      details.textContent =
        record.title ||
        record.platform ||
        record.claim ||
        "Untitled Record";

      const status = document.createElement("p");
      status.textContent = "Status: " + record.status;

      const approveBtn = document.createElement("button");
      approveBtn.textContent = "Approve";
      approveBtn.onclick = () =>
        updateAdminStatus(
          collection.key,
          record.id,
          "Approved"
        );

      const rejectBtn = document.createElement("button");
      rejectBtn.textContent = "Reject";
      rejectBtn.onclick = () =>
        updateAdminStatus(
          collection.key,
          record.id,
          "Rejected"
        );

      const reviewBtn = document.createElement("button");
      reviewBtn.textContent = "Under Review";
      reviewBtn.onclick = () =>
        updateAdminStatus(
          collection.key,
          record.id,
          "Under Review"
        );

      card.appendChild(title);
      card.appendChild(details);
      card.appendChild(status);
      card.appendChild(approveBtn);
      card.appendChild(rejectBtn);
      card.appendChild(reviewBtn);

      container.appendChild(card);

    });

  });

document.getElementById("adminPendingCount").textContent = pending;
  document.getElementById("adminApprovedCount").textContent = approved;
  document.getElementById("adminRejectedCount").textContent = rejected;

  updateVerificationStatistics();
}

// Update verification status
function updateAdminStatus(key, recordId, newStatus) {

  const records = JSON.parse(
    localStorage.getItem(key) || "[]"
  );

  const index = records.findIndex(
    record => record.id === recordId
  );

  if (index === -1) {
    alert("Record not found!");
    return;
  }

  const oldStatus = records[index].status;

  records[index].status = newStatus;

  records[index].reviewDate =
    new Date().toLocaleString();

  localStorage.setItem(
    key,
    JSON.stringify(records)
  );

  // Save verification history
  let history = JSON.parse(
    localStorage.getItem("truthguard_admin_history") || "[]"
  );

history.push({
    recordId: recordId,
    title: records[index].title || "Untitled News",
    category: key,
    oldStatus: oldStatus,
    newStatus: newStatus,
    date: new Date().toLocaleString()
});
  
    localStorage.setItem(
    "truthguard_admin_history",
    JSON.stringify(history)
  );

  loadAdminRecords();
  refreshReports();

  alert("Status updated: " + newStatus);
}

// Initialize Admin System
document.addEventListener("DOMContentLoaded", function () {

  prepareAdminRecords();
  loadAdminRecords();

});
function updateNewsStatus(index, status) {

  let records = JSON.parse(
    localStorage.getItem("truthguard_news") || "[]"
  );

  if (!records[index]) {
    alert("News record not found!");
    return;
  }

  records[index].status = status;
  records[index].updatedAt = new Date().toLocaleString();

  localStorage.setItem(
    "truthguard_news",
    JSON.stringify(records)
  );

  // Save approved and rejected records to history
  if (status === "Approved" || status === "Rejected") {

    let history = JSON.parse(
      localStorage.getItem("truthguard_history") || "[]"
    );

    history.push({
      title: records[index].title || "Untitled",
      organization: records[index].organization || "",
      claim: records[index].claim || "",
      status: status,
      updatedAt: records[index].updatedAt
    });

    localStorage.setItem(
      "truthguard_history",
      JSON.stringify(history)
    );
  }
function displayAdminRecords() {
  const container = document.getElementById("adminRecords");
  if (!container) return;

  const records = JSON.parse(
    localStorage.getItem("truthguard_news") || "[]"
  );

  container.innerHTML = "";

  if (records.length === 0) {
    container.innerHTML = "<p>No news records available.</p>";
    return;
  }

  records.forEach(function(record, index) {
    const item = document.createElement("div");

    item.innerHTML = `
      <h3>${escapeHTML(record.title || "Untitled")}</h3>
      <p>Organization: ${escapeHTML(record.organization || "")}</p>
      <p>Claim: ${escapeHTML(record.claim || "")}</p>
      <p>Status: <strong>${escapeHTML(record.status || "Pending Review")}</strong></p>

      <button onclick="updateNewsStatus(${index}, 'Under Review')">
        Under Review
      </button>

      <button onclick="updateNewsStatus(${index}, 'Approved')">
        Approve
      </button>

      <button onclick="updateNewsStatus(${index}, 'Rejected')">
        Reject
      </button>

      <hr>
    `;

    container.appendChild(item);
  });
}

function updateVerificationStatistics() {
  const records = JSON.parse(
    localStorage.getItem("truthguard_news") || "[]"
  );

  const total = records.length;
  const pending = records.filter(r =>
    !r.status || r.status === "Pending"
  ).length;
  const approved = records.filter(r =>
    r.status === "Approved"
  ).length;
  const rejected = records.filter(r =>
    r.status === "Rejected"
  ).length;

  document.getElementById("totalNews").textContent = total;
  document.getElementById("pendingNews").textContent = pending;
  document.getElementById("approvedNews").textContent = approved;
  document.getElementById("rejectedNews").textContent = rejected;
}
document.addEventListener("DOMContentLoaded", function () {
  prepareAdminRecords();
  loadAdminRecords();
  displayAdminRecords();
updateVerificationStatistics();  
});
function displayVerificationHistory() {

  const container = document.getElementById("historyRecords");

  if (!container) return;

  const records = JSON.parse(
    localStorage.getItem("truthguard_admin_history") || "[]"
  );

  container.innerHTML = "";

  if (records.length === 0) {
    container.innerHTML =
      "<p>No verification history available.</p>";
    return;
  }

  records.slice().reverse().forEach(record => {

    const item = document.createElement("div");

    item.innerHTML = `
      <h3>${escapeHTML(record.title || "Untitled News")}</h3>
<p>Record ID: ${escapeHTML(String(record.recordId))}</p>
      <p>Category: ${escapeHTML(record.category)}</p>
      <p>Previous Status: ${escapeHTML(record.oldStatus)}</p>
    <p>
  New Status:
  <strong style="color: ${
    record.newStatus === "Approved" ? "green" : "red"
  }">
    ${escapeHTML(record.newStatus)}
  </strong>
</p>  
      <p>Date: ${escapeHTML(record.date)}</p>
    `;

    container.appendChild(item);

  });
}
document.addEventListener("DOMContentLoaded", function () {
  displayVerificationHistory();
});
