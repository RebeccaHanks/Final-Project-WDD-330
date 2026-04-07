let eventsData = [];

async function loadEvents() {
  let res = await fetch("data/events.json");
  eventsData = await res.json();

  let search = document.getElementById("searchInput").value.toLowerCase();

  let container = document.getElementById("events");
  container.innerHTML = "";

  let filtered = eventsData.filter(e =>
    e.name.toLowerCase().includes(search) ||
    e.location.toLowerCase().includes(search)
  );

  filtered.forEach(e => {
    let div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${e.image}" />
      <h3>${e.name}</h3>
      <p>${e.date}</p>
      <button onclick="openModal(${e.id})">View</button>
    `;

    container.appendChild(div);
  });
}

function viewEvent(id) {
  localStorage.setItem("currentEvent", id);
  window.location.href = "event.html";
}

window.onload = loadEvents;


// load event details
if (document.getElementById("eventDetails")) {
  let id = localStorage.getItem("currentEvent");

  fetch("data/events.json")
    .then(r => r.json())
    .then(data => {
      let e = data.find(x => x.id == id);
      document.getElementById("eventDetails").innerHTML = `
        <img src="${e.image}" />
        <h2>${e.name}</h2>
        <p>${e.description}</p>
        <p><strong>Location:</strong> ${e.location}</p>
        <p><strong>Date:</strong> ${e.date}</p>
        `;
    });
}

function openModal(id) {
  let e = eventsData.find(x => x.id == id);

  document.getElementById("modalDetails").innerHTML = `
    <img src="${e.image}" />
    <h2>${e.name}</h2>
    <p>${e.description}</p>
    <p><strong>Location:</strong> ${e.location}</p>
    <p><strong>Date:</strong> ${e.date}</p>
    <a href="${e.ticket || '#'}" target="_blank">Get Tickets</a>
    <br><br>
    <button onclick="saveFavorite(${e.id})">Favorite</button>
    <button onclick="rsvpEvent(${e.id})">RSVP</button>
  `;

  localStorage.setItem("currentEvent", id);

  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
