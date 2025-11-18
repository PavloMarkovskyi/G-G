const body = document.body;
const menuBtn = document.querySelector(".menu__btn");
const menuMobile = document.querySelector(".header__menu-list");
menuBtn.addEventListener("click", () => {
  menuMobile.classList.toggle("menu--open");
  if (menuMobile.classList.contains("menu--open")) {
    body.classList.add("no-scroll");
  } else {
    body.classList.remove("no-scroll");
  }
});

const menulink = document.querySelectorAll(".header__link");

menulink.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: "smooth" });
    menuMobile.classList.remove("menu--open");
    body.classList.remove("no-scroll");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalAction = document.getElementById("modal-action");
  modalAction.addEventListener("click", (e) => {
    e.preventDefault();
    closeModal();
  });
  const closeButtons = modal.querySelectorAll("[data-close], .modal__close");

  function openModal(title, body, actionHref = "#") {
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modalAction.setAttribute("href", actionHref);
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  closeButtons.forEach((btn) => btn.addEventListener("click", closeModal));
  modal.querySelector(".modal__overlay").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.querySelectorAll(".promo__btn, .concert__btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const row = e.target.closest("tr");
      const title = row ? row.querySelector("td").innerText : "Замовлення";
      openModal(
        "Підтвердження замовлення",
        `Ви хочете замовити квиток: ${title}?`,
        "#"
      );
    });
  });

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const params = new URLSearchParams(new FormData(form)).toString();
      const endpoint =
        form.getAttribute("action") || "https://example.com/submit";

      fetch(endpoint + "?" + params, { method: "GET", mode: "no-cors" })
        .then(() => {
          openModal(
            "Дякуємо",
            "Ваше повідомлення надіслано. Ми зв’яжемось з вами найближчим часом."
          );
          form.reset();
        })
        .catch(() => {
          openModal(
            "Дякуємо",
            "Ваше повідомлення надіслано. Ми зв’яжемось з вами найближчим часом."
          );
          form.reset();
        });
    });
  }
});
