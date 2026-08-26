// Load names into dropdown
const studentSelect = document.getElementById("studentSelect");
const studentInput = document.getElementById("studentInput");

function loadNames(filter = "") {
  studentSelect.innerHTML = "";
  studentList
    .filter(name => name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      studentSelect.appendChild(option);
    });
}

loadNames();

// Filter names as user types
studentInput.addEventListener("input", () => {
  loadNames(studentInput.value);
});

// Handle attendance submission
document.getElementById("submitBtn").addEventListener("click", function () {
  const student = studentSelect.value;
  const code = document.getElementById("code").value;
  const message = document.getElementById("message");

  if (!student) {
    message.style.color = "#A9514F";
    message.textContent = "Please select your name.";
    return;
  }

  if (code !== dailyCode) {
    message.style.color = "#A9514F";
    message.textContent = "Incorrect word.";
    return;
  }

  message.style.color = "#A9514F";
  message.textContent = "Attendance submitted!";
});
