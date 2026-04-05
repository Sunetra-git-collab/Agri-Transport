function login() {
    let role = document.getElementById("role").value;
    localStorage.setItem("userRole", role);
    window.location.href = "dashboard.html";
}

function loadDashboard() {
    let role = localStorage.getItem("userRole");

    if (role === "Farmer") {
        document.getElementById("farmer").style.display = "block";
    } else {
        document.getElementById("transporter").style.display = "block";
    }
}

function goToRequest() {
    window.location.href = "request.html";
}

function submitRequest() {
    alert("Request Submitted!");
}