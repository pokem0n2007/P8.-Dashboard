const container = document.getElementById("cards-container");
const buttons = document.querySelectorAll(".time-select button");
let data = [];
let currentView = "daily";

fetch("data.json")
  .then(res => res.json())
  .then(json => {
    data = json;
    renderCards();
  });

function renderCards() {
  container.innerHTML = "";
  data.forEach(item => {
    const { title, timeframes } = item;
    const current = timeframes[currentView].current;
    const previous = timeframes[currentView].previous;
    const label = currentView === "daily" ? "Yesterday" : "Last Week";

    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.title = title;

    card.innerHTML = `
      <div class="card-header"></div>
      <div class="card-content">
        <div class="top">
          <h2>${title}</h2>
          <span>...</span>
        </div>
        <p>${current}hrs</p>
        <small>${label} - ${previous}hrs</small>
      </div>
    `;

    container.appendChild(card);
  });
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentView = btn.dataset.time;
    renderCards();
  });
});
