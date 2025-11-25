// ====================================
// 1. Modo Oscuro / Volver
// ====================================

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const btn = document.querySelector('.toggle-btn');
    btn.textContent = document.body.classList.contains('dark-mode')
        ? "☀️ Claro" 
        : "🌙 Oscuro";
}

function backToMain() {
    document.getElementById("mainView").style.display = "block";
    document.getElementById("detailView").style.display = "none";
}

// ====================================
// 2. Grafo Radial
// ====================================

function generateGraph() {
    const container = document.getElementById("graphContainer");
    container.innerHTML = "";

    const width = container.offsetWidth || 800;
    const height = container.offsetHeight || 800;

    const centerX = width / 2;
    const centerY = height / 2;

    const categories = Object.keys(osintData.categories);
    if (categories.length === 0) {
        const msg = document.createElement("p");
        msg.textContent = "No se encontraron categorías en Google Sheets.";
        msg.style.textAlign = "center";
        msg.style.marginTop = "40px";
        container.appendChild(msg);
        return;
    }

    const baseRadius = Math.min(width, height);
    const radiusCat = baseRadius * 0.25;
    const radiusTool = baseRadius * 0.40;

    const step = (2 * Math.PI) / categories.length;

    // Nodo raíz
    const root = document.createElement("div");
    root.className = "node root";
    root.style.left = `${centerX}px`;
    root.style.top = `${centerY}px`;
    root.style.transform = "translate(-50%, -50%)";
    root.textContent = "OSINT Framework";
    container.appendChild(root);

    // Categorías
    categories.forEach((cat, i) => {
        const angle = i * step;

        const catX = centerX + Math.cos(angle) * radiusCat;
        const catY = centerY + Math.sin(angle) * radiusCat;

        const node = document.createElement("div");
        node.className = "node category";
        node.textContent = cat;
        node.style.left = `${catX}px`;
        node.style.top = `${catY}px`;
        node.style.transform = "translate(-50%, -50%)";
        container.appendChild(node);

        const tools = osintData.categories[cat] || [];
        const arc = step * 0.7;

        tools.forEach((tool, j) => {
            const tAngle = angle - arc/2 + arc * (j+1)/(tools.length+1);

            const tX = centerX + Math.cos(tAngle) * radiusTool;
            const tY = centerY + Math.sin(tAngle) * radiusTool;

            const tNode = document.createElement("div");
            tNode.className = "node tool";
            tNode.textContent = tool.name;
            tNode.style.left = `${tX}px`;
            tNode.style.top = `${tY}px`;
            tNode.onclick = () => showToolDetail(tool);
            tNode.style.transform = "translate(-50%, -50%)";

            container.appendChild(tNode);
        });
    });
}

// ====================================
// 3. Detail Cards
// ====================================

function showToolDetail(tool) {
    document.getElementById("mainView").style.display = "none";
    document.getElementById("detailView").style.display = "block";

    document.getElementById("toolTitle").textContent = tool.name;
    document.getElementById("toolDescription").textContent = tool.description;

    const cards = document.getElementById("cardsContainer");
    cards.innerHTML = "";

    // Websites
    const web = document.createElement("div");
    web.className = "card";
    web.innerHTML = `<h3>🌐 Sitios Web Relacionados</h3>
        ${tool.websites.map(w => `<a class="card-link" href="${w}" target="_blank">${w}</a>`).join("")}`;
    cards.appendChild(web);

    // Manual / ejemplo
    const man = document.createElement("div");
    man.className = "card";
    man.innerHTML = `<h3>📘 Ejemplo de Uso</h3>
        <p>${tool.manual || ""}</p>`;
    cards.appendChild(man);

    // Extra
    const ex = document.createElement("div");
    ex.className = "card";
    ex.innerHTML = `<h3>💡 Casos de Uso</h3>
        <ul>${tool.examples.map(e => `<li>${e}</li>`).join("")}</ul>`;
    cards.appendChild(ex);
}

// ====================================
// 4. Search
// ====================================

function searchTool() {
    const q = document.getElementById("searchInput").value.toLowerCase();
    const nodes = document.querySelectorAll(".node.tool");

    nodes.forEach(n => {
        if (!q) return n.classList.remove("highlight");
        if (n.textContent.toLowerCase().includes(q)) n.classList.add("highlight");
        else n.classList.remove("highlight");
    });
}

// ====================================
// 5. CSV Parser compatible con Google Sheets
// ====================================

function parseCSV(text) {

    function parseRow(row) {
        const out = [];
        let cur = "";
        let inQ = false;

        for (let i = 0; i < row.length; i++) {
            const c = row[i];
            const n = row[i+1];

            if (c === '"' && inQ && n === '"') { cur += '"'; i++; continue; }
            if (c === '"') { inQ = !inQ; continue; }
            if (c === ',' && !inQ) { out.push(cur.trim()); cur=""; continue; }
            cur += c;
        }
        out.push(cur.trim());
        return out;
    }

    const lines = text.split(/\r?\n/).filter(l => l.trim());
    const headers = parseRow(lines[0]);

    const idxCat = headers.indexOf("Categoría");
    const idxNom = headers.indexOf("Nombre");
    const idxRef = headers.indexOf("Referencia");
    const idxDes = headers.indexOf("Descripción");
    const idxEje = headers.indexOf("Ejemplo de uso");

    const data = { categories:{} };

    for (let i=1;i<lines.length;i++) {
        const row = parseRow(lines[i]);
        if (!row[idxNom]) continue;

        const cat = row[idxCat] || "General";
        const nom = row[idxNom];
        const ref = row[idxRef] || "";
        const des = row[idxDes] || "";
        const eje = row[idxEje] || "";

        if (!data.categories[cat]) data.categories[cat] = [];

        data.categories[cat].push({
            name: nom,
            description: des,
            websites: ref.includes("http") ? [ref] : ["https://google.com/search?q="+encodeURIComponent(nom)],
            manual: eje,
            examples: eje ? [eje] : []
        });
    }

    return data;
}

// ====================================
// 6. Load CSV from Google Sheets
// ====================================

const CSV_FILE =
 "https://docs.google.com/spreadsheets/d/1IFVGLdLey2lzLoaUOOkxnx1lAfdVtJGn1lpjkzgpL-Y/export?format=csv&gid=136194715";

window.addEventListener("DOMContentLoaded", () => {
    fetch(CSV_FILE)
        .then(r => r.text())
        .then(t => { osintData = parseCSV(t); generateGraph(); })
        .catch(e => { console.error("Error cargando Google Sheets:", e); generateGraph(); });
});
