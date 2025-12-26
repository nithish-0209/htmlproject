// ===== GLOBAL DATA =====
let students = JSON.parse(localStorage.getItem("students")) || [];
let currentStudent = "";

// ===== LOGIN FUNCTIONS =====
function teacherLogin() {
  const user = document.getElementById("teacherUser").value;
  const pass = document.getElementById("teacherPass").value;

  if (user === "admin" && pass === "admin123") {
    showTeacherDashboard();
  } else {
    alert("Invalid Teacher Credentials!");
  }
}

function studentLogin() {
  const name = document.getElementById("studentUser").value.trim();

  if (name === "") {
    alert("Please enter your name!");
    return;
  }

  currentStudent = name;
  showStudentDashboard();
}

// ===== DASHBOARD DISPLAY =====
function showTeacherDashboard() {
  document.getElementById("loginSection").style.display = "none";
  document.getElementById("teacherDashboard").style.display = "block";
  document.getElementById("studentDashboard").style.display = "none";
  renderTeacherTable();
}

function showStudentDashboard() {
  document.getElementById("loginSection").style.display = "none";
  document.getElementById("teacherDashboard").style.display = "none";
  document.getElementById("studentDashboard").style.display = "block";
  renderStudentTable();
}

// ===== ADD MARKS =====
function addMarks() {
  const name = document.getElementById("stuName").value.trim();
  const marks = document.getElementById("marks").value;

  if (name === "" || marks === "") {
    alert("Please enter student name and marks!");
    return;
  }

  if (marks < 0 || marks > 100) {
    alert("Marks should be between 0 and 100");
    return;
  }

  const performance = getPerformance(marks);

  // Check if student already exists
  const index = students.findIndex(s => s.name === name);

  if (index !== -1) {
    students[index].marks = marks;
    students[index].performance = performance;
  } else {
    students.push({
      name,
      marks,
      performance
    });
  }

  localStorage.setItem("students", JSON.stringify(students));

  document.getElementById("stuName").value = "";
  document.getElementById("marks").value = "";

  renderTeacherTable();
}

// ===== PERFORMANCE LOGIC =====
function getPerformance(marks) {
  if (marks >= 80) return "Excellent";
  if (marks >= 60) return "Good";
  if (marks >= 40) return "Average";
  return "Needs Improvement";
}

// ===== TABLE RENDERING =====
function renderTeacherTable() {
  const table = document.getElementById("teacherTable");
  table.innerHTML = "";

  students.forEach(student => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.marks}</td>
        <td class="${getClass(student.marks)}">${student.performance}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

function renderStudentTable() {
  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  const studentData = students.filter(
    student => student.name.toLowerCase() === currentStudent.toLowerCase()
  );

  if (studentData.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="3">No records found</td>
      </tr>
    `;
    return;
  }

  studentData.forEach(student => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.marks}</td>
        <td class="${getClass(student.marks)}">${student.performance}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

// ===== PERFORMANCE COLOR CLASS =====
function getClass(marks) {
  if (marks >= 80) return "good";
  if (marks >= 60) return "good";
  if (marks >= 40) return "average";
  return "poor";
}

// ===== LOGOUT =====
function logout() {
  document.getElementById("loginSection").style.display = "flex";
  document.getElementById("teacherDashboard").style.display = "none";
  document.getElementById("studentDashboard").style.display = "none";
}
