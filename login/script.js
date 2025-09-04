const KEY = "usersData";
const form = document.getElementById("form");
const list = document.getElementById("list");

function readData() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function render() {
  const users = readData();
  list.innerHTML = "";
  if (users.length === 0) {
    list.innerHTML = "<p>saved of users </p>";
    return;
  }
  users.forEach(u => {
    const div = document.createElement("div");
    div.textContent = "Name: " + u.username + ", Contact: " + u.contact;
    list.appendChild(div);
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const contact = document.getElementById("contact").value.trim();
  if (!username || !contact) return alert("Fill all fields");

  const users = readData();
  users.push({ username, contact });
  saveData(users);

  form.reset();
  render();
});

render();