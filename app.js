

const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";



const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapIcon = document.querySelector(".dropdown i");

// Populate currency dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    // Set default values
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  // Flag update on currency change
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Update flag image based on selected currency
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");

  if (img) {
    img.src = newSrc;
  }
};

// Fetch and update exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();
  const URL = `${BASE_URL}/${from}.json`;

  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error("Failed to fetch exchange rate.");

    const data = await response.json();
    const rate = data[from][to];

    if (!rate) throw new Error("Exchange rate not available.");

    const finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = `Error: ${error.message}`;
    console.error("Exchange Rate Error:", error);
  }
};

// Handle currency swap on icon click
swapIcon.addEventListener("click", () => {
 
  swapIcon.style.transform = "rotate(180deg)";
  setTimeout(() => {
    swapIcon.style.transform = "rotate(0deg)";
  }, 300);


  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

 
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});


window.addEventListener("load", () => {
  updateExchangeRate();
});


btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});
