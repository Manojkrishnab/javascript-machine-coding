// Filtering the users with handling all edge cases

let searchEl = document.getElementById("searchInput");
let usersDiv = document.getElementById("usersList");

const usersList = [
  { id: 1, name: "Amit Sharma", email: "amit.sharma@example.com" },
  { id: 2, name: "Priya Verma", email: "priya.verma@example.com" },
  { id: 3, name: "Rahul Mehta", email: "rahul.mehta@example.com" },
  { id: 4, name: "Neha Gupta", email: "neha.gupta@example.com" },
  { id: 5, name: "Karan Singh", email: "karan.singh@example.com" },
  { id: 6, name: "Sneha Iyer", email: "sneha.iyer@example.com" },
  { id: 7, name: "Vikram Patel", email: "vikram.patel@example.com" },
  { id: 8, name: "Anjali Rao", email: "anjali.rao@example.com" },
  { id: 9, name: "Rohit Kumar", email: "rohit.kumar@example.com" },
  { id: 10, name: "Pooja Nair", email: "pooja.nair@example.com" }
];

function renderUsers(usersList) {
  usersDiv.innerHTML = "";
  for (let i = 0; i < usersList.length; i++) {
    let userDiv = document.createElement("div");
    userDiv.classList.add("flex", "gap-4", "justify-center");

    let nameEl = document.createElement("p");
    nameEl.classList.add("text-lg", "font-normal");
    nameEl.textContent = usersList[i].name;

    let emailEl = document.createElement("p");
    emailEl.classList.add("text-lg", "font-normal");
    emailEl.textContent = usersList[i].email;

    userDiv.append(nameEl, emailEl);
    usersDiv.appendChild(userDiv);
  }
}

renderUsers(usersList);

function handleSearch(event) {
  if (event.target.value === "") {
    renderUsers(usersList);
    return;
  }

  let searchValue = event.target.value.trim().toLowerCase();

  let filteredUsers = usersList.filter((user) =>
    user.name.toLowerCase().includes(searchValue) ||
    user.email.toLowerCase().includes(searchValue)
  )

  if (filteredUsers.length === 0) {
    usersDiv.innerHTML = "";
    let msgEl = document.createElement("h3");
    msgEl.classList.add("text-2xl", "font-semibold");
    msgEl.textContent = "No Users Found!";
    usersDiv.append(msgEl);
  } else {
    renderUsers(filteredUsers);
  }
}

function debounce(func, delay) {
  let timerId;

  return function (event) {
    clearTimeout(timerId);
    timerId = setTimeout(() => func(event), delay);
  }
}

searchEl.addEventListener("input", debounce(handleSearch, 400));