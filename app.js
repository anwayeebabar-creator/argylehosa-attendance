const studentInput = document.getElementById("studentInput");
const dropdown = document.getElementById("dropdown");

function updateDropdown(filter) {
  dropdown.innerHTML = "";
  const matches = studentList.filter(name =>
    name.toLowerCase().includes(filter.toLowerCase())
  );

  if (matches.length === 0 || filter.trim() === "") {
    dropdown.style.display = "none";
    return;
  }

  matches.forEach(name => {
    const item = document.createElement("div");
    item.textContent = name;
    item.addEventListener("click", () => {
      studentInput.value = name;
      dropdown.style.display = "none";
    });
    dropdown.appendChild(item);
  });

  dropdown.style.display = "block";
}

studentInput.addEventListener("input", () => {
  updateDropdown(studentInput.value);
});

document.getElementById("submitBtn").addEventListener("click", function () {
  const typedName = studentInput.value.trim();
  const code = document.getElementById("code").value;
  const message = document.getElementById("message");

  if (!studentList.includes(typedName)) {
    message.style.color = "#F8F8F8";
    message.textContent = "Name not found.";
    return;
  }

  if (code !== dailyCode) {
    message.style.color = "#F8F8F8";
    message.textContent = "Incorrect word.";
    return;
  }

  message.style.color = "#F8F8F8";
  message.textContent = "Attendance submitted!";
});
