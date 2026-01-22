const loginView = document.querySelector(".login-wrapper");
const resetView = document.querySelector(".reset-wrapper");

const forgotLink = document.querySelector(".forgot-link");
const registerBtn = document.querySelector(".register-btn");
const unknownBtn = document.querySelector(".unknown-username-btn");
const helpBtn = document.querySelector(".help-btn");

const supportModal = document.querySelector(".support-modal");
const registerModal = document.querySelector(".register-modal");

const modalCloses = document.querySelectorAll(".modal-close");
const loader = document.querySelector(".page-loader");

/* =========================
   HELPERS
========================= */
function showLoader(ms = 300) {
  loader.classList.add("active");
  setTimeout(() => loader.classList.remove("active"), ms);
}

function openModal(modal) {
  modal.removeAttribute("hidden");   // ✅ KEY FIX
  modal.classList.add("active");
}

function closeModal(modal) {
  modal.classList.remove("active");
  modal.setAttribute("hidden", "");  // ✅ KEY FIX
}

/* =========================
   EVENTS
========================= */

// Forgot password
forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  showLoader();
  setTimeout(() => {
    loginView.hidden = true;
    resetView.hidden = false;
  }, 250);
});

// Register with Online Banking
registerBtn.addEventListener("click", () => {
  showLoader();
  setTimeout(() => openModal(registerModal), 250);
});

// Support Hub (?)
helpBtn.addEventListener("click", () => {
  openModal(supportModal);
});

// Close buttons (X)
modalCloses.forEach((btn) => {
  btn.addEventListener("click", () => {
    closeModal(registerModal);
    closeModal(supportModal);
  });
});

// Optional: click outside modal to close
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    closeModal(registerModal);
    closeModal(supportModal);
  }
});


/* =========================
   PASSWORD VISIBILITY TOGGLE
========================= */

document.querySelectorAll(".password-toggle").forEach(toggle => {
  toggle.addEventListener("click", () => {
    const input = toggle.previousElementSibling;

    if (input.type === "password") {
      input.type = "text";
      toggle.classList.add("active");
    } else {
      input.type = "password";
      toggle.classList.remove("active");
    }
  });
});
