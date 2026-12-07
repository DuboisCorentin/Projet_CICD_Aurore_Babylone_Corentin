const $ = (id) => document.getElementById(id); // mini fonction pour faire un getElementByID

async function refresh() {
  try {
    const res = await fetch("/health");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();

    $("dot").className = "dot ok";
    $("state").textContent = "Application en ligne";
    $("version").textContent = data.version;
    $("commit").textContent = data.commit.slice(0, 7);
    $("buildDate").textContent = new Date(data.buildDate).toLocaleString("fr-FR");
    $("uptime").textContent = `${data.uptime} s`;
  } catch {
    $("dot").className = "dot ko";
    $("state").textContent = "Application injoignable";
  }
}

refresh();
setInterval(refresh, 10000);
