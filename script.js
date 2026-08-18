/* =========================
   DATA STORAGE
========================= */

let students = JSON.parse(
    localStorage.getItem("engineeringStudents")
) || [];

let faculty = JSON.parse(
    localStorage.getItem("engineeringFaculty")
) || [];


/* =========================
   NAVIGATION
========================= */

function toggleMenu() {

    document.getElementById("navMenu")
        .classList.toggle("active");

}


/* =========================
   GENERATE REGISTRATION ID
========================= */

function generateID(type) {

    const random = Math.floor(
        100000 + Math.random() * 900000
    );

    return "ED2026-" + type + "-" + random;
}


/* =========================
   SUCCESS MODAL
========================= */

function showSuccess(title, message, id) {

    document.getElementById("successTitle").textContent = title;

    document.getElementById("successMessage").textContent = message;

    document.getElementById("registrationId").textContent = id;

    document.getElementById("successModal").style.display = "flex";
}


function closeModal() {

    document.getElementById("successModal").style.display = "none";

    window.location.href = "#home";
}


/* =========================
   STUDENT REGISTRATION
========================= */

document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("studentName").value.trim();

    const phone =
        document.getElementById("studentPhone").value.trim();

    const email =
        document.getElementById("studentEmail").value.trim()
        .toLowerCase();

    const gender =
        document.getElementById("studentGender").value;

    const branch =
        document.getElementById("studentBranch").value;


    /* PHONE VALIDATION */

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10 digit phone number.");

        return;
    }


    /* EMAIL VALIDATION */

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Please enter a valid email address.");

        return;
    }


    /* DUPLICATE CHECK */

    const duplicate = students.some(student =>
        student.email === email ||
        student.phone === phone
    );


    if (duplicate) {

        alert(
            "A student is already registered with this email or phone number."
        );

        return;
    }


    /* CREATE REGISTRATION */

    const student = {

        id: generateID("ST"),

        name: name,

        phone: phone,

        email: email,

        gender: gender,

        branch: branch,

        date: new Date().toLocaleString()

    };


    students.push(student);


    localStorage.setItem(
        "engineeringStudents",
        JSON.stringify(students)
    );


    /* SUCCESS */

    showSuccess(

        "🎉 Registration Successful!",

        "Congratulations! Your registration for Engineering Day 2026 has been successfully completed.",

        student.id

    );


    this.reset();

});


/* =========================
   FACULTY REGISTRATION
========================= */

document.getElementById("facultyForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("facultyName").value.trim();

    const designation =
        document.getElementById("facultyDesignation").value.trim();


    const facultyMember = {

        id: generateID("FC"),

        name: name,

        designation: designation,

        date: new Date().toLocaleString()

    };


    faculty.push(facultyMember);


    localStorage.setItem(
        "engineeringFaculty",
        JSON.stringify(faculty)
    );


    showSuccess(

        "🎉 Faculty Registration Successful!",

        "Thank you for registering for Engineering Day 2026. We look forward to celebrating with you!",

        facultyMember.id

    );


    this.reset();

});


/* =========================
   ADMIN LOGIN
========================= */

document.getElementById("adminForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("adminUsername").value;

    const password =
        document.getElementById("adminPassword").value;


    /*
       DEMO LOGIN

       Username: admin
       Password: admin123
    */

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        document
            .getElementById("dashboard")
            .classList.remove("hidden");

        document
            .getElementById("dashboard")
            .scrollIntoView();

        document
            .getElementById("loginError")
            .textContent = "";

        updateDashboard();

    } else {

        document
            .getElementById("loginError")
            .textContent =
            "Invalid username or password.";

    }

});


/* =========================
   LOGOUT
========================= */

function adminLogout() {

    document
        .getElementById("dashboard")
        .classList.add("hidden");

    document
        .getElementById("adminForm")
        .reset();

    window.location.href = "#admin";

}


/* =========================
   DASHBOARD STATISTICS
========================= */

function updateDashboard() {

    document.getElementById("totalStudents")
        .textContent = students.length;

    document.getElementById("totalFaculty")
        .textContent = faculty.length;


    document.getElementById("computerCount")
        .textContent =
        countBranch("Computer Science");

    document.getElementById("electricalCount")
        .textContent =
        countBranch("Electrical Engineering");

    document.getElementById("miningCount")
        .textContent =
        countBranch("Mining Engineering");

    document.getElementById("civilCount")
        .textContent =
        countBranch("Civil Engineering");

    document.getElementById("mechanicalCount")
        .textContent =
        countBranch("Mechanical Engineering");

    document.getElementById("nursingCount")
        .textContent =
        countBranch("Nursing");


    displayStudents();

    displayFaculty();

}


function countBranch(branch) {

    return students.filter(
        student => student.branch === branch
    ).length;

}


/* =========================
   DISPLAY STUDENTS
========================= */

function displayStudents() {

    const table =
        document.getElementById("studentTable");

    const search =
        document.getElementById("searchStudent")
        .value.toLowerCase();

    const branch =
        document.getElementById("filterBranch")
        .value;


    const filtered =
        students.filter(student => {

            const matchesSearch =
                student.name
                    .toLowerCase()
                    .includes(search) ||
                student.email
                    .toLowerCase()
                    .includes(search) ||
                student.phone
                    .includes(search);

            const matchesBranch =
                branch === "" ||
                student.branch === branch;

            return matchesSearch && matchesBranch;

        });


    table.innerHTML = "";


    filtered.forEach(student => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.phone}</td>

            <td>${student.email}</td>

            <td>${student.gender}</td>

            <td>${student.branch}</td>

            <td>${student.date}</td>

            <td>
                <button
                    class="delete-btn"
                    onclick="deleteStudent('${student.id}')">
                    Delete
                </button>
            </td>

        `;


        table.appendChild(row);

    });

}


/* =========================
   DISPLAY FACULTY
========================= */

function displayFaculty() {

    const table =
        document.getElementById("facultyTable");

    table.innerHTML = "";


    faculty.forEach(member => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${member.id}</td>

            <td>${member.name}</td>

            <td>${member.designation}</td>

            <td>${member.date}</td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteFaculty('${member.id}')">

                    Delete

                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


/* =========================
   DELETE STUDENT
========================= */

function deleteStudent(id) {

    if (!confirm("Delete this student registration?")) {

        return;

    }


    students =
        students.filter(
            student => student.id !== id
        );


    localStorage.setItem(
        "engineeringStudents",
        JSON.stringify(students)
    );


    updateDashboard();

}


/* =========================
   DELETE FACULTY
========================= */

function deleteFaculty(id) {

    if (!confirm("Delete this faculty registration?")) {

        return;

    }


    faculty =
        faculty.filter(
            member => member.id !== id
        );


    localStorage.setItem(
        "engineeringFaculty",
        JSON.stringify(faculty)
    );


    updateDashboard();

}


/* =========================
   EXPORT STUDENTS CSV
========================= */

function exportStudents() {

    if (students.length === 0) {

        alert("No student registrations available.");

        return;

    }


    let csv =
        "Registration ID,Name,Phone,Email,Gender,Branch,Date\n";


    students.forEach(student => {

        csv +=
            `"${student.id}",` +
            `"${student.name}",` +
            `"${student.phone}",` +
            `"${student.email}",` +
            `"${student.gender}",` +
            `"${student.branch}",` +
            `"${student.date}"\n`;

    });


    const blob =
        new Blob([csv], {
            type: "text/csv"
        });


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        "Engineering_Day_Student_Registrations.csv";

    link.click();


    URL.revokeObjectURL(url);

}