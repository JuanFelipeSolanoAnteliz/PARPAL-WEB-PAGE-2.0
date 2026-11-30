# Propuesta visual

Servicio: ingeniería y construcción industrial para clientes de West Texas.

Rama: codex/propuesta-visual. Base: ad6655e (master).

Dirección fotográfica y editorial: amarillo de marca, lienzo cálido, tipos amplios, hero fotográfico y capítulos con las tres áreas de servicio.

Se conserva Manrope local y la identidad entregada por el cliente; prevalecen sobre las fuentes y paletas sugeridas por la skill. Sin cifras o testimonios nuevos, imágenes de stock ni 3D. Voz profesional, directa y técnica.

Hero: presenta categoría, región y contacto. Capacidades: tres áreas con rutas propias. Proyecto: West Pyote con enlace al alcance y B4LTW. Empresa: proceso de tres pasos con foto de campo. Equipo: cuatro integrantes y directorio completo desplegable. Cierre: contacto por mailto real.

Movimiento: entrada de hero, respuestas de hover/press y photo-chapters en capacidades para recorrer las tres áreas, sin shaders ni movimiento continuo añadido. Reduced motion y lectura sin JavaScript conservan contenido.

Fotos: archivos existentes del cliente; no hay sustitutos ni material generado. Correo existente info@parpalco.com. No se agrega formulario ni backend.

Comparar con: npm run build; npm run dev -- 4185
Abrir http://127.0.0.1:4185/es/index.html o /en/index.html.

Las 14 rutas ES/EN se conservan y reciben el sistema visual de esta propuesta. El trabajo no modifica master ni publica producción.

## Revisión

Las 14 páginas de esta rama pasan node scripts/check.mjs. La portada ES se revisó en Chrome a 1440×900 y 390×844, incluido el recorrido nativo a 320px del verificador. Hay capturas de ambas propuestas en la carpeta local proposals/review de la carpeta principal.

El directorio de equipo completo conserva todos los nombres y cargos; cuatro retratos se muestran inicialmente. En la propuesta visual, los capítulos fotográficos no contienen enlaces ocultos: el acceso a todos los servicios permanece visible en su encabezado.

Cambios tras la primera revisión: contraste de texto, proporción del proyecto, foco de teclado, controles de 44px en el pie, jerarquía del cierre y foto B4LTW en contacto. Se mantienen las fotografías y el contenido del repositorio; los assets de áreas se reutilizan como imágenes generales, sin atribuirles un proyecto concreto.

Los informes completos del verificador de diseño quedan en docs/qa. Sus observaciones no equivalen a pruebas de funcionalidad: incluyen restricciones de su retícula, escala y estructura de plantilla y reconocimiento limitado de títulos en español. No se aplica ninguna exención ni se modifica el verificador. Los tamaños intermedios y la interacción manual completa no se han auditado exhaustivamente.
