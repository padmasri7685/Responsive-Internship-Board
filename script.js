const internships = [
  {
    title: "Frontend Developer Intern",
    company: "Brightside Studio",
    location: "Remote",
    duration: "3 months",
    stipend: "₹18,000",
    category: "Web Development",
    logo: "B",
    logoColor: "logo-green"
  },
  {
    title: "Python Developer Intern",
    company: "Northstar Labs",
    location: "Bengaluru",
    duration: "6 months",
    stipend: "₹22,000",
    category: "Python",
    logo: "N",
    logoColor: "logo-blue"
  },
  {
    title: "Product Design Intern",
    company: "Paperplane",
    location: "Remote",
    duration: "4 months",
    stipend: "₹15,000",
    category: "UI/UX",
    logo: "P",
    logoColor: "logo-peach"
  },
  {
    title: "Java Software Intern",
    company: "Vertex Systems",
    location: "Pune",
    duration: "6 months",
    stipend: "₹20,000",
    category: "Java",
    logo: "V",
    logoColor: "logo-violet"
  },
  {
    title: "Data Science Intern",
    company: "Sage Analytics",
    location: "Hyderabad",
    duration: "5 months",
    stipend: "₹25,000",
    category: "Data Science",
    logo: "S",
    logoColor: "logo-teal"
  },
  {
    title: "Full Stack Developer Intern",
    company: "Goodspace",
    location: "Mumbai",
    duration: "3 months",
    stipend: "₹16,000",
    category: "Web Development",
    logo: "G",
    logoColor: "logo-yellow"
  },
  {
    title: "Machine Learning Intern",
    company: "Mosaic AI",
    location: "Remote",
    duration: "6 months",
    stipend: "₹28,000",
    category: "Python",
    logo: "M",
    logoColor: "logo-violet"
  },
  {
    title: "UX Research Intern",
    company: "Common Thread",
    location: "Delhi",
    duration: "4 months",
    stipend: "₹14,000",
    category: "UI/UX",
    logo: "C",
    logoColor: "logo-peach"
  },
  {
    title: "Backend Engineering Intern",
    company: "Orbit Technologies",
    location: "Chennai",
    duration: "6 months",
    stipend: "₹24,000",
    category: "Java",
    logo: "O",
    logoColor: "logo-blue"
  },
  {
    title: "Data Analyst Intern",
    company: "Fieldnotes",
    location: "Remote",
    duration: "3 months",
    stipend: "₹17,000",
    category: "Data Science",
    logo: "F",
    logoColor: "logo-green"
  }
];

const internshipGrid = document.querySelector("#internship-grid");
const searchInput = document.querySelector("#search-input");
const filterButtons = document.querySelectorAll(".filter-chip");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const resetButton = document.querySelector("#reset-filters");
const applyDialog = document.querySelector("#apply-dialog");
const applyForm = document.querySelector("#apply-form");
const dialogRole = document.querySelector("#dialog-role");
const formMessage = document.querySelector("#form-message");
const closeDialogButton = document.querySelector(".dialog-close");

let activeCategory = "All";

function createInternshipCard(internship) {
  const card = document.createElement("article");
  card.className = "internship-card";

  const top = document.createElement("div");
  top.className = "card-top";

  const companyLockup = document.createElement("div");
  companyLockup.className = "company-lockup";

  const logo = document.createElement("span");
  logo.className = `company-logo ${internship.logoColor}`;
  logo.setAttribute("aria-hidden", "true");
  logo.textContent = internship.logo;

  const company = document.createElement("span");
  company.className = "company-name";
  company.textContent = internship.company;
  companyLockup.append(logo, company);

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = internship.category;
  top.append(companyLockup, category);

  const title = document.createElement("h3");
  title.textContent = internship.title;

  const details = document.createElement("div");
  details.className = "card-details";
  details.innerHTML = `<span><span class="detail-icon" aria-hidden="true">⌖</span>${internship.location}</span>
    <span><span class="detail-icon" aria-hidden="true">◷</span>${internship.duration}</span>`;

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";
  const stipend = document.createElement("span");
  stipend.className = "stipend";
  stipend.textContent = internship.stipend;
  const stipendPeriod = document.createElement("small");
  stipendPeriod.textContent = " / month";
  stipend.append(stipendPeriod);

  const applyButton = document.createElement("button");
  applyButton.className = "apply-button";
  applyButton.type = "button";
  applyButton.textContent = "Apply now ↗";
  applyButton.addEventListener("click", () => openApplication(internship));
  bottom.append(stipend, applyButton);

  card.append(top, title, details, bottom);
  return card;
}

function renderInternships() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredInternships = internships.filter((internship) => {
    const matchesCategory = activeCategory === "All" || internship.category === activeCategory;
    const searchableText = `${internship.title} ${internship.company} ${internship.location} ${internship.category}`.toLowerCase();
    return matchesCategory && searchableText.includes(searchTerm);
  });

  internshipGrid.replaceChildren(...filteredInternships.map(createInternshipCard));
  resultsCount.textContent = `${filteredInternships.length} ${filteredInternships.length === 1 ? "opportunity" : "opportunities"}`;
  emptyState.hidden = filteredInternships.length > 0;
  internshipGrid.hidden = filteredInternships.length === 0;
}

function openApplication(internship) {
  dialogRole.textContent = `${internship.title} · ${internship.company}`;
  formMessage.textContent = "";
  applyForm.reset();
  applyDialog.showModal();
  document.querySelector("#applicant-name").focus();
}

searchInput.addEventListener("input", renderInternships);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderInternships();
  });
});

resetButton.addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All";
  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === "All";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderInternships();
  searchInput.focus();
});

closeDialogButton.addEventListener("click", () => applyDialog.close());

applyDialog.addEventListener("click", (event) => {
  if (event.target === applyDialog) applyDialog.close();
});

applyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Thanks! Your application details are ready to be sent.";
  applyForm.reset();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

filterButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.category === "All"));
});
renderInternships();
