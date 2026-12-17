document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Close Mobile Navbar Collapse Automatically After Tapping a Nav Link
  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = document.querySelectorAll("#resortNav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Scroll-Spy: Highlight Active Nav Link Based on Section in View
  const sections = document.querySelectorAll("header[id], section[id]");

  const updateActiveNavLink = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = "home";

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      if (target === `#${currentId}`) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  // 4. Pre-select Room in Booking Form When Clicking a Room Card's "Book" Button
  const roomSelect = document.getElementById("roomType");
  const bookButtons = document.querySelectorAll(".select-room-btn");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  // 5. Claim Offer Modal Action: Pre-fill Room & Promo Code
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const offerModalEl = document.getElementById("offerModal");
  const specialRequestInput = document.getElementById("specialRequest");

  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener("click", () => {
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      if (roomSelect) {
        roomSelect.value = "Sea View Deluxe";
      }
      if (specialRequestInput && !specialRequestInput.value.includes("SUNRISE20")) {
        specialRequestInput.value = "Promo code: SUNRISE20";
      }
    });
  }

  // 6. Bootstrap 5 Custom Form Validation & Success Alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");
  const closeSuccessAlert = document.getElementById("closeSuccessAlert");

  if (closeSuccessAlert && successAlert) {
    closeSuccessAlert.addEventListener("click", () => {
      successAlert.classList.add("d-none");
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        bookingForm.classList.remove("was-validated");
        bookingForm.reset();
        if (successAlert) {
          successAlert.classList.remove("d-none");
          successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      } else {
        bookingForm.classList.add("was-validated");
      }
    });
  }
});