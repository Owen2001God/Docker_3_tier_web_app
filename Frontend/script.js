const form = document.getElementById("userForm");
const table = document.getElementById("userTable");
const message = document.getElementById("message");

// Load users on page load
window.onload = fetchUsers;

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  const res = await fetch("http://localhost:3000/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });

  const data = await res.json();
  message.innerText = data.message;

  form.reset();
  fetchUsers();
});

// Fetch users from backend
async function fetchUsers() {
  const res = await fetch("http://localhost:3000/users");
  const users = await res.json();

  table.innerHTML = "";
  users.forEach((user) => {
    table.innerHTML += `
      <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
      </tr>
    `;
  });
}
