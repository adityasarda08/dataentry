let employees = [];
let idCounter = 1;

const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");
const count = document.getElementById("count");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", addEmployee);

function addEmployee() {
  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  // Validation
  if (!name || !profession || !age) {
    message.textContent =
      "Error : Please Make sure All the fields are filled before adding in an employee !";
    message.className = "error";
    return;
  }

  const employee = {
    id: idCounter++,
    name,
    profession,
    age
  };

  employees.push(employee);

  message.textContent = "Success : Employee Added!";
  message.className = "success";

  // Clear inputs
  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";

  renderEmployees();
}

function renderEmployees() {
  employeeList.innerHTML = "";

  if (employees.length === 0) {
    count.textContent = "You have 0 Employees.";
    return;
  }

  count.textContent = `You have ${employees.length} Employees.`;

  employees.forEach((emp, index) => {
    const div = document.createElement("div");
    div.className = "employee-row";

div.innerHTML = `
  <div class="employee-box">
    ${index + 1}.
    <span>Name : ${emp.name}</span>
    <span>Profession: ${emp.profession}</span>
    <span>Age:${emp.age}</span>
  </div>

  <button class="delete-btn" onclick="deleteEmployee(${emp.id})">
    Delete User
  </button>
`;

    employeeList.appendChild(div);
  });
}

function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  renderEmployees();
}
