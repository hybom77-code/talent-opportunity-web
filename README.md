# Talent + Opportunity 🌟

Página web profesional de registro y postulación de candidatos para recursos humanos, con diseño moderno, bilingüe, aviso de privacidad integrado y lista para orquestarse con **n8n**.

---

## 🎨 Identidad Visual
El diseño sigue estrictamente la paleta solicitada:
- **Morado Real & Violeta**: `#7C3AED`, `#581C87`, `#3B0764` (creatividad, tecnología, liderazgo).
- **Verde Esmeralda & Menta**: `#10B981`, `#059669`, `#34D399` (crecimiento, éxito, oportunidad).
- **Blanco & Neutros Claros**: `#FFFFFF`, `#F8FAFC`, `#F1F5F9` (limpieza, legibilidad y contraste óptimo).

---

## 🚀 Características Principales

1. **Página de Bienvenida (Landing / Hero)**:
   - Logotipo con isotipo `T+O`, barra de navegación limpia y selector de idioma (**ES / EN**).
   - Hero section con propuesta de valor y distintivo destacado: **100% Digital**.
   - Proceso paso a paso:
     - **01. Completa tu perfil**: Datos de contacto y carga de CV en PDF.
     - **02. Evaluación inteligente**: Análisis de experiencia y competencias mediante herramientas avanzadas.
     - **03. Conexión directa**: *Podrás recibir notificaciones sobre oportunidades compatibles con tu perfil*.

2. **Formulario de 4 Campos**:
   - **Nombre completo**: Validación de longitud mínima (3 caracteres) y caracteres alfabéticos.
   - **Correo electrónico**: Validación de formato RFC de email en tiempo real.
   - **Teléfono de contacto**: Validación de formato internacional o local (7 a 15 dígitos numéricos).
   - **Curriculum Vitae (Exclusivo PDF)**:
     - Zona interactiva *Drag & Drop* y explorador de archivos.
     - Restricción estricta: solo archivos con extensión `.pdf` y tipo MIME `application/pdf`.
     - Límite máximo de tamaño (10 MB).
     - Badge de previsualización con nombre, peso en KB/MB y botón para remover.

3. **Selector Español / Inglés (i18n)**:
   - Conmutador en la barra superior.
   - Traduce instantáneamente todos los textos, títulos, placeholders, pistas, mensajes de error y modales.
   - Guarda la preferencia en el `localStorage` del navegador.

4. **Conexión Segura al Orquestador n8n (Producción)**:
   - Envía un `POST` `multipart/form-data` con los campos y el archivo binario del PDF directamente a tu Webhook de n8n.
   - **Acceso público retirado**: La URL de conexión se gestiona de forma privada en el código fuente (`script.js` en la variable `N8N_WEBHOOK_URL`), sin exponer controles ni diálogos de configuración a los usuarios finales.
   - La confirmación de éxito con el mensaje "Postulación recibida" y el botón "Cerrar" solo se muestra cuando el nodo Webhook de n8n responde exitosamente con estado HTTP 2xx.

5. **Ventana de Conversación para Chatbot**:
   - Botón flotante y ventana desplegable en esquina inferior derecha con la misma identidad visual (verde, morado y blanco).
   - Incluye saludo inicial bilingüe (ES/EN), sugerencias rápidas, indicador de escritura animado, reinicio de conversación y envío con `Enter`.
   - Conexión directa a n8n mediante la constante `N8N_CHATBOT_WEBHOOK_URL` en `script.js` (envía JSON con `chatInput`, `message`, `sessionId`, `language` y `submittedAt`).

---

## 📁 Estructura del Proyecto

```text
proyecto RRHH/
├── index.html       # Estructura semántica HTML5, accesible y responsiva
├── styles.css       # Estilos CSS3 modernos (variables, gradientes, animaciones)
├── script.js        # Lógica vanilla JS (i18n, validación, drag-drop y webhook fetch)
└── README.md        # Documentación de instalación y especificaciones
```

---

## ⚙️ Conexión con el Orquestador n8n

### Estructura de los Datos Recibidos en n8n
El formulario despacha un objeto `FormData` con:
| Campo | Tipo | Descripción |
|---|---|---|
| `fullName` | `string` | Nombre completo del postulante |
| `email` | `string` | Correo electrónico validado |
| `phone` | `string` | Teléfono de contacto validado |
| `cvFile` | `binary` (PDF) | Documento PDF del CV para análisis |
| `language` | `string` | Idioma de la postulación (`es` o `en`) |
| `submittedAt` | `ISO 8601 string` | Fecha y hora de envío |

---

## 💻 Cómo Ejecutar Localmente

### Opción 1: Abrir directamente en el navegador
Haz doble clic sobre `index.html` o arrástralo a Google Chrome / Safari / Edge / Firefox.

### Opción 2: Con Python
```bash
python3 -m http.server 8000
```
Luego abre tu navegador en `http://localhost:8000`.
