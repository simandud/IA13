# 🏡 PropiedadesPlus - Portal Inmobiliario

Portal inmobiliario moderno y minimalista donde los propietarios pueden registrar sus propiedades y los usuarios pueden buscar propiedades para venta y alquiler.

## ✨ Características

### Para Visitantes
- 🔍 **Búsqueda Avanzada**: Filtra propiedades por ubicación, tipo, precio y más
- 🗺️ **Mapa Interactivo**: Explora propiedades en un mapa con marcadores clickeables
- 🏠 **Detalles Completos**: Galerías de fotos, especificaciones y características
- 💰 **Calculadora de Hipoteca**: Calcula pagos mensuales automáticamente
- 📱 **Contacto Directo**: Solicita información directamente al propietario
- ⭐ **Testimonios**: Lee experiencias de otros usuarios

### Para Propietarios
- 👤 **Registro y Login**: Sistema de autenticación seguro
- ➕ **Publicar Propiedades**: Formulario completo para registrar propiedades
- 📊 **Panel de Control**: Gestiona todas tus propiedades publicadas
- 🗑️ **Eliminar Propiedades**: Control total sobre tus publicaciones
- 📍 **Geolocalización**: Agrega ubicación en el mapa para tus propiedades

## 🎨 Diseño

- **Estilo**: Minimalista y elegante
- **Colores**: Blanco, gris claro con acentos en azul oscuro y verde
- **Animaciones**: Transiciones suaves en hover y scroll
- **Responsivo**: Adaptable a todos los dispositivos

## 🚀 Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con animaciones
- **JavaScript (Vanilla)**: Funcionalidad interactiva
- **Leaflet.js**: Mapas interactivos
- **localStorage**: Base de datos local

## 📦 Estructura del Proyecto

```
IA13/
├── index.html              # Página principal
├── property-details.html   # Detalles de propiedades
├── login.html             # Login y registro
├── owner-dashboard.html   # Panel de propietario
├── styles.css            # Estilos CSS
├── app.js                # JavaScript página principal
├── property-details.js   # JavaScript detalles
├── auth.js               # Sistema de autenticación
├── dashboard.js          # JavaScript dashboard
├── database.js           # Gestión de datos
└── README.md             # Documentación
```

## 🎯 Uso

### Para Usuarios (Buscar Propiedades)

1. Abre `index.html` en tu navegador
2. Usa la barra de búsqueda para filtrar propiedades
3. Explora el mapa interactivo
4. Haz clic en una propiedad para ver detalles completos
5. Usa la calculadora de hipoteca (para ventas)
6. Solicita información al propietario

### Para Propietarios (Publicar Propiedades)

1. Haz clic en "Publicar Propiedad" en la navegación
2. Regístrate o inicia sesión
3. Completa el formulario con los datos de tu propiedad
4. Agrega imágenes (URLs) y características
5. Publica y gestiona tus propiedades desde el panel

## 💾 Base de Datos

El proyecto usa **localStorage** para almacenar datos:
- **users**: Usuarios registrados
- **properties**: Propiedades publicadas
- **currentUser**: Sesión actual

### Datos de Ejemplo

El sistema incluye 6 propiedades de ejemplo:
- Casa moderna con jardín (Venta)
- Apartamento céntrico amueblado (Alquiler)
- Local comercial (Alquiler)
- Casa de playa (Venta)
- Departamento con amenidades (Venta)
- Terreno comercial (Venta)

## 🔐 Seguridad

**Nota**: Este es un proyecto de demostración. En producción:
- Las contraseñas deben estar hasheadas
- Usar una base de datos real (MySQL, MongoDB, etc.)
- Implementar validación del lado del servidor
- Agregar protección CSRF y XSS
- Usar HTTPS

## 📱 Responsive Design

El sitio es completamente responsivo y se adapta a:
- 📱 Móviles (< 768px)
- 💻 Tablets (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 🌟 Características Especiales

1. **Smooth Scrolling**: Navegación suave entre secciones
2. **Hover Animations**: Efectos visuales en tarjetas
3. **Custom Scrollbar**: Barra de desplazamiento personalizada
4. **Loading States**: Animaciones de carga
5. **Error Handling**: Mensajes de error amigables
6. **Form Validation**: Validación en tiempo real

## 🎓 SEO Optimización

- Meta tags descriptivos
- Keywords relevantes
- Títulos semánticos
- Alt text en imágenes
- URLs amigables
- Estructura HTML semántica

## 🔧 Personalización

### Cambiar Colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --primary-color: #2c5f7c;
    --secondary-color: #3a8fb7;
    --accent-color: #4a9d8e;
    /* ... más colores */
}
```

### Agregar Más Propiedades de Ejemplo

Edita `database.js` en la función `initSampleData()`.

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo y comercial.

## 👨‍💻 Desarrollo

Para desarrollo local:

1. Clona el repositorio
2. Abre `index.html` en tu navegador
3. No se requiere servidor, funciona directamente

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Para preguntas o soporte, contacta a través de:
- Email: info@propiedadesplus.com
- Teléfono: +1 (555) 123-4567

---

**Desarrollado con ❤️ para PropiedadesPlus**
