function checkCredentials() {

    const u = "Basty";
    const p = "AlmakramKeaneCody";

    let userNameInput =
    document.getElementById("Username").value;

    let passCodeInput =
    document.getElementById("Password").value;

    if (userNameInput === u &&
        passCodeInput === p) {

        document.getElementById("feedback")
        .innerHTML =
        "<h5 class='text-success'>Login successful!</h5>";

        setTimeout(function () {

            window.location.href =
            "notebook.html";

        }, 1000);

    }

    else {

        document.getElementById("feedback")
        .innerHTML =
        "<h5 class='text-danger'>Invalid username or password.</h5>";

    }

}

/* OPEN NOTEBOOK */
function openNotebook(subject, teacher) {

    document.getElementById("dashboardPage")
    .style.display = "none";

    document.getElementById("classroomPage")
    .style.display = "block";

    document.getElementById("subjectTitle")
    .innerHTML = subject;

    document.getElementById("teacherName")
    .innerHTML = teacher;

}

/* SIDEBAR */
function showDashboard() {

    document.getElementById("dashboardPage")
    .style.display = "block";

    document.getElementById("classroomPage")
    .style.display = "none";

}

function showTasks() {

    alert("Tasks Page");

}

function showProfile() {

    alert("Profile Page");

}

function logoutUser() {

    window.location.href =
    "index.html";

}