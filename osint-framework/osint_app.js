// Generar el grafo de herramientas
function generateGraph() {
    const container = document.getElementById('graphContainer');
    container.innerHTML = '';
    
    // Nodo raíz
    const rootNode = document.createElement('div');
    rootNode.className = 'node root';
    rootNode.textContent = 'OSINT Framework';
    rootNode.style.left = '50%';
    rootNode.style.top = '50%';
    rootNode.style.transform = 'translate(-50%, -50%)';
    container.appendChild(rootNode);

    const categories = Object.keys(osintData.categories);
    const angleStep = (2 * Math.PI) / categories.length;
    const categoryRadius = 200;

    categories.forEach((category, i) => {
        const angle = i * angleStep;
        const x = 50 + Math.cos(angle) * categoryRadius / 5;
        const y = 50 + Math.sin(angle) * categoryRadius / 5;

        // Nodo de categoría
        const categoryNode = document.createElement('div');
        categoryNode.className = 'node category';
        categoryNode.textContent = category;
        categoryNode.style.left = x + '%';
        categoryNode.style.top = y + '%';
        categoryNode.style.transform = 'translate(-50%, -50%)';
        container.appendChild(categoryNode);

        const tools = osintData.categories[category];
        const toolAngleStep = angleStep / (tools.length + 1);

        // Nodos de herramientas
        tools.forEach((tool, j) => {
            const toolAngle = angle + toolAngleStep * (j + 1 - tools.length / 2);
            const toolRadius = categoryRadius + 100;
            const toolX = 50 + Math.cos(toolAngle) * toolRadius / 5;
            const toolY = 50 + Math.sin(toolAngle) * toolRadius / 5;

            const toolNode = document.createElement('div');
            toolNode.className = 'node';
            toolNode.textContent = tool.name;
            toolNode.style.left = toolX + '%';
            toolNode.style.top = toolY + '%';
            toolNode.style.transform = 'translate(-50%, -50%)';
            toolNode.onclick = () => showToolDetail(tool);
            container.appendChild(toolNode);
        });
    });
}

// Mostrar detalles de la herramienta
function showToolDetail(tool) {
    document.getElementById('mainView').style.display = 'none';
    document.getElementById('detailView').style.display = 'block';
    
    document.getElementById('toolTitle').textContent = tool.name;
    document.getElementById('toolDescription').textContent = tool.description;
    
    const cardsContainer = document.getElementById('cardsContainer');
    cardsContainer.innerHTML = '';

    // Card de sitios web
    const websiteCard = document.createElement('div');
    websiteCard.className = 'card';
    websiteCard.innerHTML = `
        <h3>🌐 Sitios Web Relacionados</h3>
        ${tool.websites.map(site => `<a href="${site}" target="_blank" class="card-link">${site}</a>`).join('')}
    `;
    cardsContainer.appendChild(websiteCard);

    // Card de manual
    const manualCard = document.createElement('div');
    manualCard.className = 'card';
    manualCard.innerHTML = `
        <h3>📖 Manual de Uso</h3>
        <p class="tool-description">${tool.manual}</p>
    `;
    cardsContainer.appendChild(manualCard);

    // Card de ejemplos
    const examplesCard = document.createElement('div');
    examplesCard.className = 'card';
    examplesCard.innerHTML = `
        <h3>💡 Ejemplos de Uso</h3>
        <ul>
            ${tool.examples.map(example => `<li>${example}</li>`).join('')}
        </ul>
    `;
    cardsContainer.appendChild(examplesCard);
}

// Volver a la vista principal
function backToMain() {
    document.getElementById('mainView').style.display = 'block';
    document.getElementById('detailView').style.display = 'none';
}

// Buscar herramientas
function searchTool() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const nodes = document.querySelectorAll('.node:not(.root):not(.category)');
    
    nodes.forEach(node => {
        if (node.textContent.toLowerCase().includes(searchTerm)) {
            node.style.background = '#FF9800';
            node.style.transform = 'translate(-50%, -50%) scale(1.2)';
        } else {
            node.style.background = '#4CAF50';
            node.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    });
}

// Modo oscuro
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const btn = document.querySelector('.toggle-btn');
    if (document.body.classList.contains('dark-mode')) {
        btn.textContent = '☀️ Modo Claro';
    } else {
        btn.textContent = '🌙 Modo Oscuro';
    }
}

// Parser de CSV
function parseCSV(text) {
    const lines = text.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const result = { categories: {} };
    
    for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        
        const values = lines[i].split(',').map(v => v.trim());
        const category = values[0] || 'General';
        const toolName = values[1] || `Herramienta ${i}`;
        
        if (!result.categories[category]) {
            result.categories[category] = [];
        }
        
        const websites = [];
        for (let j = 2; j < Math.min(values.length, 5); j++) {
            if (values[j] && values[j].startsWith('http')) {
                websites.push(values[j]);
            }
        }
        
        if (websites.length === 0) {
            websites.push('https://google.com/search?q=' + encodeURIComponent(toolName));
        }
        
        result.categories[category].push({
            name: toolName,
            description: values[5] || `Herramienta OSINT: ${toolName}`,
            websites: websites.length > 0 ? websites : ['https://google.com'],
            manual: values[6] || 'Visita los sitios web para más información sobre cómo usar esta herramienta.',
            examples: values[7] ? values[7].split(';').map(e => e.trim()) : ['Investigación OSINT', 'Recopilación de información', 'Análisis de datos']
        });
    }
    
    return result;
}

// Cargar archivo CSV/JSON
document.getElementById('fileInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                let newData;
                const content = event.target.result;
                
                if (file.name.endsWith('.json')) {
                    newData = JSON.parse(content);
                } else if (file.name.endsWith('.csv')) {
                    newData = parseCSV(content);
                } else {
                    throw new Error('Formato no soportado. Usa JSON o CSV');
                }
                
                osintData = newData;
                generateGraph();
                alert('✅ Archivo cargado exitosamente\n📊 Categorías: ' + Object.keys(osintData.categories).length);
            } catch (error) {
                alert('❌ Error al cargar el archivo: ' + error.message + '\n\n💡 Asegúrate de que el CSV tenga el formato:\nCategoría,Herramienta,URL1,URL2,URL3,Descripción,Manual,Ejemplos');
            }
        };
        reader.readAsText(file);
    }
});

// Inicializar el grafo al cargar la página
window.addEventListener('DOMContentLoaded', function() {
    generateGraph();
});