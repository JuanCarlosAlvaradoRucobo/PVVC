let osintData = {
    "categories": {
        "Pentesting": [
            {
                "name": "Comando wget",
                "description": "Para entender como esta estructurada la pagina web",
                "websites": ["https://www.gnu.org/software/wget/", "https://www.howtogeek.com/wget-command/", "https://linuxize.com/post/wget-command-examples/"],
                "manual": "wget -r nombredelsitioweb",
                "examples": ["Descargar sitios web completos", "Análisis de estructura web", "Backup de contenido web"]
            },
            {
                "name": "Virtual Machine Kali Linux",
                "description": "OS de Kali Linux para utilizar herramientas para ciberseguridad",
                "websites": ["https://www.kali.org/", "https://www.kali.org/docs/", "https://www.virtualbox.org/"],
                "manual": "Descargar iso y utilizar herramientas de kali linux",
                "examples": ["Pentesting", "Análisis de vulnerabilidades", "Auditoría de seguridad"]
            }
        ],
        "Indexación Buscadores": [
            {
                "name": "robots.txt",
                "description": "El archivo robots.txt indica a los buscadores que indexar y que no",
                "websites": ["https://developers.google.com/search/docs/crawling-indexing/robots/intro", "https://moz.com/learn/seo/robotstxt", "https://www.robotstxt.org/"],
                "manual": "Ingresar desde el explorador de archivos: dominio.com/robots.txt",
                "examples": ["Auditoría SEO", "Descubrimiento de directorios", "Análisis de estructura web"]
            }
        ],
        "Brechas de Datos": [
            {
                "name": "Have I Been Pwned",
                "description": "Para reconocer si tu correo a sido blanco de hackeos o intentos de accesso",
                "websites": ["https://haveibeenpwned.com/", "https://monitor.firefox.com/", "https://dehashed.com/"],
                "manual": "Entrar a la web al link de la herramienta e ingresar el email a verificar",
                "examples": ["Verificación de brechas de seguridad", "Auditoría de cuentas comprometidas", "Seguridad preventiva"]
            }
        ],
        "Información de Dominios": [
            {
                "name": "WHOIS Comando",
                "description": "WHOIS es el banco de datos mundial donde se almacena la información correspondiente a los titulares de dominios",
                "websites": ["https://whois.domaintools.com/", "https://www.whois.com/", "https://lookup.icann.org/"],
                "manual": "Ejecutar comando: whois dominio.com",
                "examples": ["Investigación de dominios", "Verificación de propiedad", "Análisis de infraestructura"]
            },
            {
                "name": "Whois Lookup",
                "description": "Herramienta web para consultar información WHOIS de dominios e IPs",
                "websites": ["https://pentest-tools.com/information-gathering/whois-lookup", "https://www.whois.com/", "https://whois.domaintools.com/"],
                "manual": "Ingresar dominio o IP en la herramienta web",
                "examples": ["Due diligence", "Investigación de infraestructura", "Análisis de propiedad de dominios"]
            }
        ],
        "Otros dominios en el mismo servidor": [
            {
                "name": "Look IP Reverse",
                "description": "Herramienta que sirve para identificar otros dominios alojados en el mismo servidor y también subdominios en un servidor dedicado",
                "websites": ["https://github.com/ggusoft/inforfinder", "https://viewdns.info/reverseip/", "https://www.yougetsignal.com/tools/web-sites-on-web-server/"],
                "manual": "Ingresar IP del servidor para descubrir todos los dominios alojados",
                "examples": ["Descubrimiento de infraestructura", "Análisis de hosting compartido", "Mapeo de activos digitales"]
            }
        ],
        "Archivo de Internet": [
            {
                "name": "Wayback Machine",
                "description": "Sirve para encontrar información como dominios, subdominios, archivos, etc. en versiones pasadas de un sitio web. Puede incluso llevar a encontrar vulnerabilidades de seguridad en el sitio web actual.",
                "websites": ["https://web.archive.org/", "https://archive.is/", "https://timetravel.mementoweb.org/"],
                "manual": "Ingresar URL del sitio web y explorar capturas históricas",
                "examples": ["Investigación histórica", "Recuperación de contenido eliminado", "Análisis de cambios en sitios web"]
            }
        ],
        "Google Dorks": [
            {
                "name": "Google Hacking",
                "description": "Usar operadores especiales en google para encontrar información especifica o sensible expuesta publicamente",
                "websites": ["https://www.exploit-db.com/google-hacking-database", "https://gist.github.com/sundowndev/283efaddbcf896ab405488330d1bbc06", "https://www.sans.org/security-resources/GoogleCheatSheet.pdf"],
                "manual": "Usar operadores: site:, filetype:, inurl:, intitle:",
                "examples": ["Encontrar archivos expuestos", "Búsqueda de vulnerabilidades", "Descubrimiento de información sensible"]
            },
            {
                "name": "Filtraciones de datos",
                "description": "Buscar información expuesta públicamente y posibles filtraciones",
                "websites": ["https://www.exploit-db.com/google-hacking-database", "https://inteltechniques.com/tools/Search.html", "https://pastebin.com/"],
                "manual": "Usar operadores: site:, ext: para buscar archivos específicos",
                "examples": ["Detectar exposición de datos", "Auditoría de seguridad", "Búsqueda de credenciales expuestas"]
            },
            {
                "name": "Enumeración de subdominios",
                "description": "Reconocimiento pasivo que emplea consultas de google para listar subdominios que google ha indexado",
                "websites": ["https://subdomainfinder.c99.nl/", "https://pentest-tools.com/information-gathering/find-subdomains-of-domain", "https://crt.sh/"],
                "manual": "Usar: site:platzi.com -www en Google",
                "examples": ["Mapeo de superficie de ataque", "Descubrimiento de activos", "Auditoría de infraestructura"]
            }
        ],
        "Metadatos": [
            {
                "name": "FOCA",
                "description": "Automatiza la búsqueda y descarga de documentos públicos desde un objetivo. Extrae metadatos y presenta informes que ayudan a mapear información sensible",
                "websites": ["https://github.com/ElevenPaths/FOCA", "https://www.elevenpaths.com/labstools/foca/index.html", "https://www.kali.org/tools/foca/"],
                "manual": "1. Crear proyecto y añadir dominio objetivo. 2. Ejecutar búsqueda automática. 3. Analizar metadatos extraídos",
                "examples": ["Extracción de información de documentos", "Descubrimiento de usuarios y rutas", "Análisis de infraestructura interna"]
            }
        ],
        "Buscadores": [
            {
                "name": "Shodan",
                "description": "Buscador de dispositivos y servicios expuestos (webcams, servidores, impresoras, routers, SCADA, bases de datos, etc.), mostrando metadatos como software, versiones, puertos abiertos",
                "websites": ["https://www.shodan.io/", "https://www.shodan.io/explore", "https://beta.shodan.io/"],
                "manual": "Buscar con queries como: apache port:80 country:MX",
                "examples": ["Descubrimiento de IoT", "Análisis de superficie de ataque", "Investigación de infraestructura expuesta"]
            }
        ],
        "Búsqueda de e-mail": [
            {
                "name": "Hunter.io",
                "description": "Busca correos asociados a un dominio (Domain Search), muestra direcciones encontradas y la fuente donde se hallaron",
                "websites": ["https://hunter.io/", "https://phonebook.cz/", "https://www.voilanorbert.com/"],
                "manual": "Introducir dominio objetivo (example.com) - devuelve lista de correos y fuentes",
                "examples": ["Enumeración de cuentas", "Prospección", "Investigación de organización"]
            },
            {
                "name": "EmailRep",
                "description": "Toma una dirección y devuelve reputación/metadata (riesgo, asociaciones en redes sociales, presencia en brechas) para evaluar si el correo es sospechoso",
                "websites": ["https://emailrep.io/", "https://haveibeenpwned.com/", "https://epieos.com/"],
                "manual": "Ingresar email en emailrep.io para analizar reputación y datos asociados",
                "examples": ["Verificación de correos", "Análisis de riesgo", "Due diligence"]
            }
        ],
        "Números celulares": [
            {
                "name": "Truecaller",
                "description": "Aplicación web que muestra los datos relacionados a un número telefónico (en caso de tenerlo registrado), como nombre y localización",
                "websites": ["https://www.truecaller.com/", "https://www.whocalld.com/", "https://www.getcontact.com/"],
                "manual": "Ingresar número telefónico para obtener información del propietario",
                "examples": ["Identificación de llamadas", "Verificación de contactos", "Investigación de números desconocidos"]
            }
        ],
        "Nombres de personal": [
            {
                "name": "Webmii",
                "description": "Investiga la información de una persona a partir de su nombre completo. Arroja un puntaje de cuánta información se obtiene",
                "websites": ["https://webmii.com/", "https://www.pipl.com/", "https://www.peekyou.com/"],
                "manual": "Introducir nombre completo y analizar resultados con score de visibilidad",
                "examples": ["Investigación de personas", "Verificación de identidad", "Análisis de presencia digital"]
            }
        ],
        "Búsqueda de nombre de usuario": [
            {
                "name": "Instantusername",
                "description": "Valida la disponibilidad de un nombre de usuario en diversas redes sociales, páginas web y videojuegos",
                "websites": ["https://instantusername.com/", "https://namechk.com/", "https://checkusernames.com/"],
                "manual": "Ingresar username y verificar disponibilidad en múltiples plataformas",
                "examples": ["Enumeración de cuentas", "Investigación de identidad digital", "Verificación de presencia online"]
            },
            {
                "name": "Namechk",
                "description": "Valida la disponibilidad de un nombre de usuario en diversas redes sociales, páginas web y videojuegos",
                "websites": ["https://namechk.com/", "https://knowem.com/", "https://checkusernames.com/"],
                "manual": "Buscar username para ver disponibilidad y cuentas existentes",
                "examples": ["Búsqueda de perfiles", "Análisis de presencia digital", "Investigación de personas"]
            },
            {
                "name": "WhatsMyName.app",
                "description": "Valida la disponibilidad de un nombre de usuario en diversas redes sociales, páginas web y videojuegos",
                "websites": ["https://whatsmyname.app/", "https://github.com/WebBreacher/WhatsMyName", "https://namechk.com/"],
                "manual": "Introducir username para búsqueda masiva en cientos de sitios",
                "examples": ["OSINT de usuarios", "Investigación digital", "Mapeo de identidad online"]
            }
        ],
        "Búsquedas inversas de imagen": [
            {
                "name": "Search By Image Extension",
                "description": "Extensión que implementa varias herramientas de búsqueda inversa de imágenes",
                "websites": ["https://chromewebstore.google.com/detail/search-by-image/cnojnbdhbhnkbcieeekonklommdnndci", "https://tineye.com/", "https://images.google.com/"],
                "manual": "Instalar extensión y hacer clic derecho en imagen para buscar en múltiples motores",
                "examples": ["Verificación de perfiles", "Detección de imágenes robadas", "Investigación de identidad"]
            }
        ],
        "Monitoreo de Twitter X": [
            {
                "name": "Sleeping Time",
                "description": "Lleva un registro de la actividad en línea de un usuario a través del monitoreo de su cuenta de twitter para determinar ciclos de sueño",
                "websites": ["https://sleepingtime.org/", "https://foller.me/", "https://accountanalysis.app/"],
                "manual": "Ingresar usuario de Twitter para analizar patrones de actividad y horarios de publicación",
                "examples": ["Análisis de patrones de comportamiento", "Determinación de zona horaria", "Investigación de rutinas"]
            },
            {
                "name": "SocialBearing",
                "description": "Lleva un registro de la actividad en línea de un usuario a través del monitoreo de su cuenta de twitter: tweets, estados de ánimo, interacciones, lenguaje",
                "websites": ["https://socialbearing.com/", "https://tweetdeck.twitter.com/", "https://foller.me/"],
                "manual": "Introducir username de Twitter para análisis completo de comportamiento",
                "examples": ["Análisis de sentimiento", "Monitoreo de actividad", "Estudio de interacciones"]
            },
            {
                "name": "Truthnest",
                "description": "Lleva un registro de la actividad en línea de un usuario a través del monitoreo de su cuenta de twitter: actividad semanal, frecuencia de publicación, horas pico",
                "websites": ["https://app.truthnest.com/", "https://foller.me/", "https://accountanalysis.app/"],
                "manual": "Analizar usuario de Twitter para obtener estadísticas de comportamiento",
                "examples": ["Análisis temporal de actividad", "Identificación de patrones", "Monitoreo de engagement"]
            }
        ],
        "Monitoreo de celular": [
            {
                "name": "Chatwatch",
                "description": "Lleva un registro de la actividad en línea de un usuario a través del monitoreo de su número telefónico en WhatsApp",
                "websites": ["https://chatwatch.app/", "https://watools.io/", "https://www.whatsapp-monitor.com/"],
                "manual": "Agregar número telefónico para monitorear patrones de conexión y desconexión",
                "examples": ["Análisis de patrones de sueño", "Detección de actividad", "Correlación de usuarios"]
            }
        ],
        "Búsqueda con filtros Facebook": [
            {
                "name": "Whopostedwhat",
                "description": "Página web que aplica filtros de búsqueda en facebook por palabras clave y fechas específicas",
                "websites": ["https://whopostedwhat.com/", "https://intelx.io/", "https://www.social-searcher.com/"],
                "manual": "Usar cuenta de Facebook para buscar publicaciones con filtros de fecha y palabras clave",
                "examples": ["Investigación de eventos pasados", "Búsqueda temporal de publicaciones", "Análisis histórico"]
            },
            {
                "name": "Intelx.io",
                "description": "Motor de búsqueda especializado en datos históricos de redes sociales incluyendo Facebook",
                "websites": ["https://intelx.io/", "https://archive.org/", "https://whopostedwhat.com/"],
                "manual": "Buscar por palabras clave, correos, dominios en datos históricos",
                "examples": ["Investigación profunda", "Recuperación de datos eliminados", "Análisis forense digital"]
            }
        ],
        "Herramientas Avanzadas": [
            {
                "name": "Maltego",
                "description": "Herramienta de investigación avanzada que crea redes de información a partir de nombres, correos electrónicos, números telefónicos, sitios web. Cada nodo representa información relacionada",
                "websites": ["https://www.maltego.com/", "https://www.maltego.com/transform-hub/", "https://docs.maltego.com/"],
                "manual": "Crear proyecto, agregar entidades (dominios, personas, emails) y ejecutar transformaciones para descubrir conexiones",
                "examples": ["Mapeo de relaciones", "Investigación compleja", "Análisis de redes de información", "Correlación de datos"]
            }
        ]
    }
};