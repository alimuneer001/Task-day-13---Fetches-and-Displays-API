const usersContainer = document.getElementById("usersContainer");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");

async function fetchUsers() {
  try {
    loader.classList.remove("hide");
    errorMessage.textContent = "";

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    displayUsers(users);
  } catch (error) {
    errorMessage.textContent = "Something went wrong. Please try again later.";
    console.log("Error:", error);
  } finally {
    loader.classList.add("hide");
  }
}

function displayUsers(users) {
  usersContainer.innerHTML = "";

  users.forEach(function(user) {
    const userCard = document.createElement("div");
    userCard.classList.add("user-card");

    userCard.innerHTML = `
      <h2>${user.name}</h2>
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Website:</strong> ${user.website}</p>
      <p><strong>City:</strong> ${user.address.city}</p>
      <p><strong>Company:</strong> ${user.company.name}</p>
    `;

    usersContainer.appendChild(userCard);
  });
}

fetchUsers();