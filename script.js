const toggleBtn = document.querySelector("#billing-toggle");
const monthlyLabel = document.querySelector("#monthly-label");
const yearlyLabel = document.querySelector("#yearly-label");

const filterBtn = document.querySelectorAll(".filter-btn");
const allCard = document.querySelectorAll(".card");
const allPrice = document.querySelectorAll(".price");
const allPeriod = document.querySelectorAll(".period");
const billingNote = document.querySelectorAll(".billing-note");

// Outside the functions so it remembers its value between clicks
let isYearly = false;

// Values come from data-monthly / data-yearly in the HTML
const updatedPrice = () => {
  allPrice.forEach((price) => {
    if (isYearly) {
      price.textContent = price.dataset.yearly;
    } else {
      price.textContent = price.dataset.monthly;
    }
  });

  allPeriod.forEach((period) => {
    if (isYearly) {
      period.textContent = "/year";
    } else {
      period.textContent = "/month";
    }
  });

  billingNote.forEach((billing) => {
    if (isYearly) {
      billing.textContent = billing.dataset.yearly;
    } else {
      billing.textContent = billing.dataset.monthly;
    }
  });
};

toggleBtn.addEventListener("click", () => {
  isYearly = !isYearly;
  toggleBtn.classList.toggle("on");

  if (isYearly) {
    yearlyLabel.classList.add("selected");
    monthlyLabel.classList.remove("selected");
  } else {
    monthlyLabel.classList.add("selected");
    yearlyLabel.classList.remove("selected");
  }

  updatedPrice();
});

filterBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtn.forEach((allBtn) => {
      allBtn.classList.remove("active");
    });
    btn.classList.add("active");

    // "all" shows every card, otherwise only the matching category
    allCard.forEach((card) => {
      if (
        btn.dataset.filter === "all" ||
        card.dataset.category === btn.dataset.filter
      ) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});
