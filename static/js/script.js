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

    if (json.messaggio == 1) {
        window.location.href = "/home";  // ✅ reindirizza alla pagina home
    } else {
        return alert("Username e password gia esistenti");
    } 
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
        return alert("Accesso negato");
    }
}


document.getElementById('bottone').addEventListener('click', Registrati);
document.getElementById('Abottone').addEventListener('click', loggati);