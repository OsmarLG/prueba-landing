# ELROI Agency - Landing Page

Landing page moderna para **ELROI Agency**, mostrando capacidades de automatización multiagente inteligente para negocios escalables.

## 🎯 Objetivo

Presentar los servicios de automatización multiagente de ELROI Agency sin mencionar OpenClaw explícitamente, enfocándose en:
- Agentes de ventas (WhatsApp, CRM, follow-up)
- Creación de contenido (redes, copy, imágenes)
- Asistentes personales (calendar, emails, tareas)
- Operaciones (n8n, Notion, automatización)

## 🚀 Características

- **Diseño moderno**: Glassmorphism, gradientes animados, efectos de blur
- **Totalmente responsive**: Adaptado a móviles, tablets y desktop
- **Interactividad**: Demo interactiva con dashboard de agentes en tiempo real
- **Animaciones suaves**: Reveal on scroll, hover effects, transiciones
- **Performance optimizado**: HTML/CSS/JS vanilla sin frameworks pesados

## 🏗️ Estructura del Proyecto

```text
prueba-landing/
├── index.html              # Página principal
├── assets/
│   ├── css/
│   │   └── styles.css      # Estilos principales
│   └── js/
│       └── main.js         # Interactividad y animaciones
├── README.md               # Esta documentación
├── Dockerfile              # Configuración Docker
└── nginx.conf              # Configuración Nginx
```

## 🎨 Secciones

1. **Hero**: "Automatización inteligente multiagente para negocios escalables"
2. **Servicios**: 4 categorías de agentes especializados
3. **Demo interactiva**: Dashboard simulado de agentes trabajando
4. **Casos de uso**: Zinzino (ventas), n8n (workflows), Notion (CRM)
5. **CTAs**: "Solicitar demo", "Comenzar onboarding", "Contactar"

## 🛠️ Tecnología

- **HTML5**: Semántico y accesible
- **CSS3**: Variables CSS, Grid, Flexbox, animaciones
- **JavaScript Vanilla**: IntersectionObserver, eventos, manipulación DOM
- **Font Awesome**: Iconos
- **Google Fonts**: Inter + Space Grotesk

## 🚀 Demo Local

Desde la carpeta del proyecto:

```bash
cd /root/.openclaw/agents-workspaces/elroi-dev/projects/prueba-landing
python3 -m http.server 8000
```

Abrir en navegador: http://localhost:8000

## 🌐 Hosting

La landing está diseñada para ser hosteada en `elroi.cloud` (subdominio `agency.elroi.cloud` o similar).

### Configuración Docker

```bash
# Construir imagen
docker build -t elroi-agency-landing .

# Ejecutar contenedor
docker run -p 8080:80 elroi-agency-landing
```

### Configuración Nginx

El proyecto incluye configuración optimizada para Nginx con:
- Compresión gzip
- Cache headers
- Seguridad básica
- SSL listo (requiere certificados)

## 📱 Responsive

- **Desktop**: Layout de 4 columnas, navegación completa
- **Tablet**: 2 columnas, ajuste de tamaños
- **Mobile**: 1 columna, navegación simplificada

## 🔧 Funcionalidades JavaScript

- **Reveal on scroll**: Elementos que aparecen al hacer scroll
- **Demo interactiva**: Tabs que cambian vista del dashboard
- **Métricas en tiempo real**: Simulación de datos actualizados
- **Smooth scrolling**: Navegación suave entre secciones
- **Hover effects**: Feedback visual en tarjetas y botones

## 🎯 CTAs Optimizados

- **Solicitar Demo**: Enlace a email con subject predefinido
- **Comenzar Onboarding**: Acción simulada con feedback visual
- **Contactar**: Enlace a elroi.cloud

## 📊 SEO y Accesibilidad

- Meta tags optimizados
- HTML semántico
- ARIA labels donde necesario
- Contraste de colores WCAG compliant
- Imágenes con texto alternativo

## 🔄 Mantenimiento

Para actualizar contenido:
1. Modificar `index.html` para cambios de texto
2. Actualizar `styles.css` para cambios de diseño
3. Ajustar `main.js` para nueva interactividad

## 📈 Próximos Pasos

1. **Integración con backend**: Formularios reales de contacto
2. **Analytics**: Google Analytics o Plausible
3. **A/B testing**: Variaciones de CTAs
4. **Multilenguaje**: Soporte para inglés y otros idiomas
5. **Blog integrado**: Sección de artículos sobre automatización

## 📄 Licencia

Propietario - ELROI Agency © 2024