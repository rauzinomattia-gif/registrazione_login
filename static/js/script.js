async function Registrati(params) {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    
    if (!username || !password)
    return alert("Scrivi lo username e password");

    await fetch("/reg", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `username=${username}&password=${password}`
    });

    window.location.href = "/static/html/login.html"; 
}




async function loggati() {

    const username = document.getElementById("Ausername").value;
    const password = document.getElementById("Apassword").value;

    if (!username || !password)
        return alert("Scrivi lo username e password");

    const res = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `username=${username}&password=${password}`
    });

    const json = await res.json();

    if (json.messaggio == 1) {
        window.location.href = "/home";  // ✅ reindirizza alla pagina home
    } else {
        document.getElementById("Arisultato").innerText = "Accesso negato";
    }
}


document.getElementById('bottone').addEventListener('click', Registrati);
document.getElementById('bottone').addEventListener('click', loggati);