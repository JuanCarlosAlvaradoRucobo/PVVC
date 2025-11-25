# 🔍 OSINT Framework - Investigación Guiada

Framework interactivo para organizar y explorar herramientas OSINT (Open Source Intelligence) con sistema de investigación guiada paso a paso.

## 📁 Estructura del Proyecto

```
osint-framework/
├── index.html          # Página principal con modo guiado
├── styles.css          # Estilos completos (modo normal + guiado)
├── data.js            # Base de datos de herramientas OSINT
├── app.js             # Lógica + flujo de investigación
└── README.md          # Esta documentación
```

## 🚀 Instalación Rápida

1. **Crea una carpeta** llamada `osint-framework`
2. **Copia los 4 archivos** principales (index.html, styles.css, data.js, app.js)
3. **Abre `index.html`** en tu navegador
4. ¡Listo! No requiere instalación adicional

## ✨ Características Principales

### 🎯 **Modo Investigación Guiada** (NUEVO)
Sistema inteligente que te guía según los datos disponibles:

#### **Flujo de Investigación Optimizado:**

1. **🌐 Página Web/Servidor** (Primero)
   - Analiza la infraestructura
   - Obtén información base del dominio
   - Herramientas: WHOIS, Shodan, Google Dorks, Wayback Machine

2. **📧 Correo Electrónico** (Alta Prioridad)
   - Menos probable de encontrar
   - Puede revelar: nombre, teléfono, cuentas
   - Herramientas: Hunter.io, EmailRep, Have I Been Pwned

3. **📱 Número Telefónico** (Media Prioridad)
   - Puede estar asociado a varios nombres
   - Revela ubicaciones y patrones
   - Herramientas: Truecaller, Chatwatch

4. **🆔 Nombre de Usuario** (Redes Sociales)
   - Busca presencia en plataformas
   - Correlaciona identidades digitales
   - Herramientas: Namechk, WhatsMyName, Instantusername

5. **👤 Nombre Personal** (Usar al Final)
   - Más común de encontrar
   - Para correlacionar todos los datos
   - Herramientas: Webmii, Facebook Search, Twitter

6. **🔬 Análisis Avanzado** (Correlación)
   - Une toda la información recopilada
   - Crea mapas de relaciones
   - Herramientas: Maltego

### 🗂️ **Modo Normal**
- Vista clásica con todas las categorías
- Sistema de paginación (5 categorías por página)
- Búsqueda en tiempo real
- Navegación con teclado (← →)

### 🔍 **Búsqueda Avanzada**
- Busca en todas las páginas simultáneamente
- Resalta herramientas encontradas
- Contador de resultados por categoría
- Limpieza rápida con ESC

### 🌙 **Modo Oscuro**
- Toggle claro/oscuro
- Preferencia guardada en localStorage
- Diseño optimizado para ambos modos

### 📱 **Responsive Design**
- Adaptable a móviles, tablets y desktop
- Grid automático según ancho de pantalla

## 📋 Uso del Modo Guiado

### **Paso 1: Activar Modo Guiado**
Clic en el botón **"🎯 Modo: Normal"** → cambia a **"Modo: Guiado"**

### **Paso 2: Seleccionar Datos Disponibles**
Marca las casillas según lo que tengas:

```
✅ Página Web/Servidor    → Tienes un dominio o IP
✅ Correo Electrónico     → Tienes un email
✅ Número Telefónico      → Tienes un teléfono
✅ Nombre Personal        → Tienes el nombre completo
✅ Nombre de Usuario      → Tienes un username
```

### **Paso 3: Seguir el Flujo**
El sistema te mostrará:
- ✅ Pasos numerados en orden óptimo
- ✅ Descripción de qué hacer en cada paso
- ✅ Herramientas específicas para cada fase
- ✅ Clic en cualquier herramienta para detalles

### **Ejemplo de Uso:**

**Caso:** Tienes un dominio web y un correo electrónico

1. **Marca:** ✅ Página Web/Servidor + ✅ Correo Electrónico
2. **El sistema muestra:**
   - **Paso 1:** Análisis de Servidor (WHOIS, Shodan, etc.)
   - **Paso 2:** Búsqueda por Email (Hunter.io, EmailRep)
   - **Paso 3:** Análisis Avanzado (Maltego)

## ⌨️ Atajos de Teclado

| Tecla | Acción | Modo |
|-------|--------|------|
| `ESC` | Limpiar búsqueda | Normal |
| `←` | Página anterior | Normal |
| `→` | Página siguiente | Normal |

## 📂 Importación de Datos

### **Formato CSV**

Tu archivo debe tener esta estructura:

```csv
Capítulo,Etapa,Categoría,Nombre,Referencia,Registro,Pago,Prueba,OS,Descripción,Manual
1,,Buscadores,Shodan,https://shodan.io,TRUE,TRUE,,Web,Buscador IoT,Buscar: apache port:80
2,,Email,Hunter.io,https://hunter.io,TRUE,TRUE,,Web,Buscar emails,Ingresar dominio
```

**Columnas importantes:**
- **Columna 2 (Categoría)**: Tipo de herramienta
- **Columna 3 (Nombre)**: Nombre de la herramienta
- **Columna 4 (Referencia)**: URL oficial
- **Columna 9 (Descripción)**: Descripción OSINT
- **Columna 10 (Manual)**: Instrucciones de uso

### **Formato JSON**

```json
{
  "categories": {
    "Buscadores": [
      {
        "name": "Shodan",
        "description": "Buscador de dispositivos IoT",
        "websites": [
          "https://shodan.io",
          "https://shodan.io/explore",
          "https://beta.shodan.io"
        ],
        "manual": "Buscar con queries: apache port:80",
        "examples": [
          "Descubrimiento de IoT",
          "Análisis de superficie",
          "Investigación de infraestructura"
        ]
      }
    ]
  }
}
```

## 🎨 Personalización

### **Cambiar Categorías por Página**

Edita en `app.js`:
```javascript
const itemsPerPage = 5; // Cambia a 3, 8, 10, etc.
```

### **Ajustar Mapeo de Categorías**

Si tus categorías tienen nombres diferentes, edita en `app.js`:

```javascript
const categoryMapping = {
    'servidor': ['Información de Dominios', 'Buscadores', ...],
    'email': ['Búsqueda de e-mail', 'Brechas de Datos'],
    'phone': ['Números celulares', 'Monitoreo de celular'],
    'name': ['Nombres de personal', ...],
    'username': ['Búsqueda de nombre de usuario', ...]
};
```

### **Cambiar Colores**

Edita en `styles.css`:
```css
/* Nodo principal */
.node.root { background: #f44336; }

/* Categorías */
.node.category { background: #2196F3; }

/* Herramientas */
.node { background: #4CAF50; }

/* Modo guiado - Botón */
.mode-btn { background: #FF9800; }
```

## 🛠️ Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript Vanilla (ES6+)
- LocalStorage para preferencias
- Sin dependencias externas

## 📊 Estadísticas en Tiempo Real

El framework muestra:
- 📂 Número total de categorías
- 🔧 Número total de herramientas OSINT
- 📄 Página actual (modo normal)

## 🎯 Casos de Uso

### **1. Investigador de Seguridad**
- Usa modo guiado para investigaciones sistemáticas
- Sigue metodología OSINT probada

### **2. Pentester**
- Acceso rápido a herramientas de reconocimiento
- Flujo optimizado para pentesting

### **3. Analista de Inteligencia**
- Correlación de múltiples fuentes
- Investigación estructurada paso a paso

### **4. Estudiante**
- Aprende metodología OSINT correcta
- Entiende el orden de prioridades

### **5. Equipo de Ciberseguridad**
- Documentación centralizada
- Flujo estandarizado de investigación

## 🐛 Solución de Problemas

### ❌ **No se cargan los estilos**
- Verifica que `styles.css` esté en la misma carpeta
- Revisa que el nombre sea exactamente `styles.css`

### ❌ **No funciona JavaScript**
- Verifica que `data.js` y `app.js` estén presentes
- Abre la consola (F12) para ver errores

### ❌ **No cambia de modo**
- Refresca la página (F5)
- Limpia la caché del navegador

### ❌ **Error al cargar CSV**
- Verifica que sea UTF-8
- Revisa que tenga las columnas correctas
- Elimina filas vacías al final

### ❌ **Modo guiado no muestra herramientas**
- Carga tu CSV primero
- Verifica que las categorías coincidan con el mapeo

## 📈 Mejoras Futuras Sugeridas

- [ ] Exportar flujo de investigación a PDF
- [ ] Guardar investigaciones en progreso
- [ ] Compartir flujos personalizados
- [ ] Integración con APIs de herramientas
- [ ] Temporizador de investigación
- [ ] Notas por herramienta

## 📄 Licencia

Este proyecto es de código abierto. Siéntete libre de:
- ✅ Usar para investigaciones OSINT
- ✅ Modificar y personalizar
- ✅ Compartir con otros investigadores
- ✅ Agregar tus propias herramientas

## 🤝 Contribuciones

¿Quieres mejorar el framework?
1. Agrega más herramientas al `data.js`
2. Mejora el flujo de investigación
3. Personaliza categorías según tu metodología
4. Comparte tus mejoras con la comunidad

## 📞 Soporte

- Consulta este README para dudas comunes
- Revisa los comentarios en el código
- Adapta el mapeo de categorías a tus necesidades

## 🌟 Características Destacadas

✨ **Modo Investigación Guiada** - Único en su tipo
✨ **Flujo Optimizado OSINT** - Basado en mejores prácticas
✨ **Sin instalación** - 100% frontend
✨ **Offline-ready** - Funciona sin internet
✨ **Personalizable** - Adapta a tu metodología
✨ **Open Source** - Código abierto y gratuito

---

**Desarrollado con 💚 para la comunidad OSINT**

*Versión 2.0 - Con Sistema de Investigación Guiada*