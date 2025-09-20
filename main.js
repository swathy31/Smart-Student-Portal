// ==================== REGISTER ====================
const registerForm = document.getElementById('registerForm');
if(registerForm){
  registerForm.addEventListener('submit', function(e){
    e.preventDefault();
    let students = JSON.parse(localStorage.getItem('students')) || [];

    const roll = document.getElementById('roll').value;

    // Check for duplicate Roll No
    const duplicate = students.find(s => s.roll === roll);
    if(duplicate){
      alert('This Roll No is already registered!');
      return;
    }

    const student = {
      name: document.getElementById('name').value,
      roll: roll,
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
      gender: document.getElementById('gender').value,
      course: document.getElementById('course').value,
      skill: document.getElementById('skill').value,
      city: document.getElementById('city').value
    };

    students.push(student);
    localStorage.setItem('students', JSON.stringify(students));
    alert('Registration successful!');
    registerForm.reset();
  });
}

// ==================== ADMIN LOGIN ====================
const adminLoginForm = document.getElementById('adminLoginForm');
if(adminLoginForm){
  adminLoginForm.addEventListener('submit', function(e){
    e.preventDefault();

    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;

    if(username === "admin" && password === "admin123"){
      // Redirect to dashboard page
      window.location.href = "admin-dashboard.html";
    } else {
      alert('Invalid admin credentials!');
    }
  });

  // Admin forgot password
  document.getElementById('adminForgot').addEventListener('click', function(){
    alert('Admin password is: admin123');
  });
}

// ==================== STUDENT LOGIN ====================
const studentLoginForm = document.getElementById('studentLoginForm');
if(studentLoginForm){
  studentLoginForm.addEventListener('submit', function(e){
    e.preventDefault();

    const email = document.getElementById('studentEmail').value;
    const password = document.getElementById('studentPassword').value;

    const students = JSON.parse(localStorage.getItem('students')) || [];
    const student = students.find(s => s.email === email && s.password === password);

    if(student){
      alert(`Welcome ${student.name}!`);
      studentLoginForm.reset();
    } else {
      alert('Invalid email or password!');
    }
  });

  // Student forgot password
  document.getElementById('studentForgot').addEventListener('click', function(){
    const email = prompt('Enter your registered email:');
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const student = students.find(s => s.email === email);
    if(student){
      alert(`Your password is: ${student.password}`);
    } else {
      alert('Email not found!');
    }
  });
}

// ==================== ADMIN DASHBOARD ====================
if(window.location.pathname.includes('admin-dashboard.html')){
  const tbody = document.querySelector('#studentsTable tbody');
  const students = JSON.parse(localStorage.getItem('students')) || [];
  tbody.innerHTML = '';
  students.forEach(stu => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${stu.name}</td>
      <td>${stu.roll}</td>
      <td>${stu.email}</td>
      <td>${stu.gender}</td>
      <td>${stu.course}</td>
      <td>${stu.skill}</td>
      <td>${stu.city}</td>
    `;
    tbody.appendChild(tr);
  });
}
