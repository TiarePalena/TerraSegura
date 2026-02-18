# TerraSegura - Sitio Web Corporativo

Sitio web desarrollado para TerraSegura - Inversión Inmobiliaria, basado en la estructura de SurProfundo.com con la paleta de colores de Mirador de Villarrica.

## 🎨 Diseño

### Paleta de Colores
- **Verde Profundo**: `#2b443a` - Header, Footer, Fondos intercalados
- **Gris/Beige Claro**: `#f1efeb` - Fondos alternos
- **Dorado**: `#d4a140` - Botones y CTAs
- **Blanco**: `#ffffff` - Fondos principales

### Tipografía
- **Títulos**: Poppins (600, 700)
- **Cuerpo**: Inter (400, 500, 600, 700)

## 📁 Estructura de Archivos

```
TerraSegura/
├── index.html      - Página principal con todas las secciones
├── styles.css      - Sistema de diseño completo con responsive
└── script.js       - Funcionalidad interactiva
```

## 🔧 Características

### Secciones Incluidas
1. ✅ **Header / Navegación**
   - Logo TerraSegura
   - Menú de navegación
   - Botón CTA "Conversemos"
   - Responsive con menú hamburguesa

2. ✅ **Hero Section**
   - Slider automático con 3 slides
   - Overlay con gradiente
   - CTAs principales
   - Dots de navegación

3. ✅ **¿Qué te ofrecemos?**
   - Fondo gris/beige
   - Texto descriptivo de servicios

4. ✅ **Proyectos Destacados**
   - Grid responsive de 3 columnas
   - Cards con hover effects
   - Badges "NUEVO PROYECTO"
   - Imágenes con parallax

5. ✅ **¿Qué nos diferencia?**
   - 3 pilares: Seguridad Legal, Experiencia, Educación
   - Íconos SVG personalizados
   - Hover effects

6. ✅ **Formulario de Contacto**
   - Fondo verde profundo
   - Integración con WhatsApp
   - Validación de campos

7. ✅ **Testimonios**
   - Sección preparada para videos

8. ✅ **Footer**
   - Información de contacto completa
   - Links de navegación
   - Redes sociales
   - Copyright

9. ✅ **WhatsApp Float Button**
   - Botón fijo en la esquina inferior derecha
   - Link directo al número de contacto

### Funcionalidades JavaScript
- ✅ Slider automático del hero (5 segundos)
- ✅ Navegación móvil hamburguesa
- ✅ Smooth scroll entre secciones
- ✅ Navegación activa según scroll
- ✅ Formulario conectado a WhatsApp
- ✅ Animaciones al scroll (fade in + slide up)
- ✅ Efecto parallax en imágenes
- ✅ Sticky header

## 📱 Responsive Design

El sitio es completamente responsive con breakpoints en:
- **Desktop**: > 768px
- **Tablet**: 768px
- **Mobile**: < 480px

## 🚀 Cómo usar

1. **Abrir el sitio**
   ```bash
   # Abrir index.html en el navegador
   start index.html
   ```

2. **Personalizar contenido**
   - Editar textos en `index.html`
   - Cambiar imágenes (actualmente usando Unsplash placeholders)
   - Ajustar colores en las variables CSS de `styles.css`

3. **Actualizar información de contacto**
   - Modificar datos en la sección de contacto del HTML
   - Actualizar número de WhatsApp en script.js y HTML

## 📞 Información de Contacto

- **Dirección**: Av Las Condes 7700, Oficina 205A
- **Teléfono**: +56 9 4032 9987
- **Email**: diego@terrasegura.cl
- **WhatsApp**: +56940329987

## 🎯 Próximos Pasos (Opcional)

1. **Imágenes**
   - Reemplazar imágenes de Unsplash con fotos reales de los proyectos
   - Optimizar imágenes para web (WebP, compresión)

2. **Backend**
   - Implementar envío real de formularios (email service)
   - Base de datos para proyectos

3. **SEO**
   - Agregar meta tags específicos
   - Crear sitemap.xml
   - Implementar Schema markup

4. **Performance**
   - Lazy loading de imágenes
   - Minificación de CSS/JS
   - CDN para assets

## 📄 Licencia

© 2026 TerraSegura. Todos los derechos reservados.
