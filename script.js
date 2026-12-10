// Filtrerar menylistorna när man klickar på knapparna
const filterButtons = document.querySelectorAll(".filter-button");
const menuCategories = document.querySelectorAll(".menu-categori");

function filterMenu() {
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedCategory = button.getAttribute("data-kategori");

      menuCategories.forEach(function (category) {
        const categoryName = category.getAttribute("data-kategori");

        if (selectedCategory === "all" || categoryName === selectedCategory) {
          category.style.display = "block";
        } else {
          category.style.display = "none";
        }
      });

      filterButtons.forEach(function (button) {
        button.classList.remove("active");
      });

      button.classList.add("active");
    });
  });
}

filterMenu();

// Bokning: kontrollera fälten innan bokningen skickas
const form = document.querySelector("#signup-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const dateInput = document.querySelector("#date");
  const timeInput = document.querySelector("#time");
  const guestsInput = document.querySelector("#guests");
  const confirmation = document.querySelector("#booking-confirmation");
  const confirmationMessage = document.querySelector("#confirmation-message");

  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const dateError = document.querySelector("#date-error");
  const timeError = document.querySelector("#time-error");
  const guestsError = document.querySelector("#guests-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
      nameInput.style.border = "";
    }

    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    if (dateInput.value !== "") {
      dateError.classList.add("hidden");
    } else {
      dateError.classList.remove("hidden");
      allOk = false;
    }

    if (timeInput.value !== "") {
      timeError.classList.add("hidden");
    } else {
      timeError.classList.remove("hidden");
      allOk = false;
    }

    if (guestsInput.value !== "") {
      guestsError.classList.add("hidden");
    } else {
      guestsError.classList.remove("hidden");
      allOk = false;
    }

    if (allOk) {
      confirmationMessage.textContent =
        "Tack " +
        nameInput.value +
        "! Vi har tagit emot din bokning för " +
        guestsInput.value +
        " personer den " +
        dateInput.value +
        " kl " +
        timeInput.value +
        ". Du får en bekräftelse på " +
        emailInput.value +
        ".";

      form.style.display = "none";
      confirmation.classList.remove("hidden");
    }
  });
}
