favs.forEach(e => {
  let div = document.createElement("div");

  div.innerHTML = `
    <img src="${e.image}" />
    <h3>${e.name}</h3>
    <button onclick="removeFavorite(${e.id})">Remove</button>
  `;

  container.appendChild(div);
});

function rsvpEvent(id) {
  fetch("data/events.json")
    .then(r => r.json())
    .then(data => {
      let e = data.find(x => x.id == id);

      let list = JSON.parse(localStorage.getItem("rsvp")) || [];
      list.push(e);

      localStorage.setItem("rsvp", JSON.stringify(list));
      alert("RSVP saved!");
    });
}

function removeFavorite(id) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];

  let updated = favs.filter(e => e.id !== id);

  localStorage.setItem("favorites", JSON.stringify(updated));

  location.reload(); // refresh UI
}