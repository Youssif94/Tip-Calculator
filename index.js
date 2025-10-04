document.addEventListener("DOMContentLoaded", () => {
  const billInput = document.getElementById("bill");
  const peopleInput = document.getElementById("people");
  const tipButtons = document.querySelectorAll(".tip-button");
  const customTipInput = document.querySelector(".form__input--custom-tip");
  const tipAmountDisplay = document.getElementById("tip-amount");
  const totalPerPersonDisplay = document.getElementById("total-per-person");
  const resetButton = document.querySelector(".btn--reset");
  const errorMessage = document.querySelector(".form__error-message");

  const calculate = () => {
    const billAmount = parseFloat(billInput.value) || 0;
    const numberOfPeople = parseInt(peopleInput.value) || 0;

    let tipPercentage = 0;
    const activeTipButton = document.querySelector(".tip-button.active");

    if (customTipInput.value) {
      tipPercentage = parseFloat(customTipInput.value) || 0;
    } else if (activeTipButton) {
      tipPercentage = parseInt(activeTipButton.value);
    }

    errorMessage.textContent = "";
    peopleInput.classList.remove("form__input--error");

    if (numberOfPeople === 0) {
      errorMessage.textContent = "Can't be zero";
      peopleInput.classList.add("form__input--error");
      return;
    }

    const tipAmountPerPerson = (billAmount * (tipPercentage / 100)) / numberOfPeople;
    const totalPerPerson = billAmount / numberOfPeople + tipAmountPerPerson;

    tipAmountDisplay.textContent = `$${tipAmountPerPerson.toFixed(2)}`;
    totalPerPersonDisplay.textContent = `$${totalPerPerson.toFixed(2)}`;

    if (billAmount > 0 || numberOfPeople > 0 || tipPercentage > 0) {
      resetButton.disabled = false;
    }
  };

  const reset = () => {
    billInput.value = "";
    peopleInput.value = "";
    customTipInput.value = "";
    tipButtons.forEach((button) => button.classList.remove("active"));
    tipAmountDisplay.textContent = "$0.00";
    totalPerPersonDisplay.textContent = "$0.00";
    errorMessage.textContent = "";
    peopleInput.classList.remove("form__input--error");
    resetButton.disabled = true;
  };

  billInput.addEventListener("input", calculate);
  peopleInput.addEventListener("input", calculate);

  customTipInput.addEventListener("input", () => {
    tipButtons.forEach((button) => button.classList.remove("active"));
    calculate();
  });

  tipButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      tipButtons.forEach((btn) => btn.classList.remove("active"));
      e.target.classList.add("active");
      customTipInput.value = "";
      calculate();
    });
  });

  resetButton.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
  });

  reset();
});