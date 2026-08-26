// Load student names into dropdown
const studentSelect = document.getElementById("student");
studentList.forEach(name => {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  studentSelect.appendChild(option);
});

// Handle attendance submission
document.getElementById("submitBtn").addEventListener("click", function () {
  const student = document.getElementById("student").value;
  const code = document.getElementById("code").value;
  const message = document.getElementById("message");

  if (!student) {
    message.style.color = "red";
    message.textContent = "Please select your name.";
    return;
  }

  if (code !== dailyCode) {
    message.style.color = "red";
    message.textContent = "Incorrect code.";
    return;
  }

  message.style.color = "green";
  message.textContent = "Attendance submitted!";
});