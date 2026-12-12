const $ = (id) => document.getElementById(id); // mini fonction pour faire un getElementByID

async function refresh() {
  try {
    const res = await fetch("/health");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();

    $("dot").className = "dot ok"; // on met rond en vert
    $("state").textContent = "Application en ligne";
    $("version").textContent = data.version;
    $("commit").textContent = data.commit.slice(0, 7);
    $("buildDate").textContent = new Date(data.buildDate).toLocaleString("fr-FR");
    $("uptime").textContent = `${data.uptime} s`;
  } catch {
    $("dot").className = "dot ko"; // on met rond en rouge
    $("state").textContent = "Application injoignable";
  }
}

refresh(); // on appelle refresh au lancement
setInterval(refresh, 10000); // et on l'appelle à nouveau toutes les 10 secondes
