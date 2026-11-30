# Correcciones pendientes del proyecto

Registradas el 29 de noviembre de 2026.

## Instrucción del usuario

Mantener estas correcciones como contexto del proyecto. No implementarlas ni modificar la web por estos pendientes hasta que el usuario lo indique expresamente. El usuario autorizó comenzar por la presentación de las tres áreas en services.html; los demás pendientes siguen en espera.

## Avance autorizado: presentación de áreas

Services presenta Oil & Gas, Industrial y Design como tres filas fotográficas de gran formato con descripción visible. Por petición posterior del usuario, cada fila abre una página independiente del área, con contexto y el medio correspondiente; ya no hay desplegables en este bloque. Implementado en inglés y español. Se aclararon el título de Servicios y los títulos del proceso, se compactó Contacto y se verificó el recorrido con Tab. Los videos usan su primer fotograma como portada y pausan otros reproductores del sitio, incluso en otras pestañas del mismo origen. El primer fotograma de Design es un fondo oscuro del archivo original. La distribución de los diez servicios quedó confirmada en Framer e implementada en los carruseles descritos abajo.

## Pendientes

### Servicios específicos: avance

Se verificaron en Framer la colección Services (`ydBQFtKGW`) y los filtros de las tres páginas de área. Hay diez servicios únicos: seis corresponden a Oil & Gas, tres a Industrial y cuatro a Design. Civil Works & Earthworks, Concrete Works & Foundations y Structural Steel Fabrication & Erection se comparten entre Industrial y Oil & Gas. Cada vista de área ahora contiene su carrusel manual, con imágenes y descripciones del CMS y traducción al español. Evidencia en `docs/framer-services-source.json`; contenido en `src/service-catalog.mjs`. La vista general de los diez servicios ya está implementada al final de Services, antes de Contacto, con enlaces a todas las áreas correspondientes. Los carruseles de cada área ahora avanzan automáticamente cada cuatro segundos, en bucle infinito, con pausa manual y por interacción.

1. **Servicios:** la página está incorrecta e incompleta. Existen tres áreas y diez servicios, cada uno perteneciente a un área específica. La vista general debe presentar las tres áreas, una descripción general y, al final, una vista de todos los servicios. Cada área debe tener su propia vista con sus servicios específicos y más contexto sobre lo que se hace en ella. Los nombres y la distribución ya se confirmaron en Framer; la vista general de todos los servicios ya está implementada al final de Services.
2. **Team:** faltan miembros y la vista de detalle de cada integrante.
3. **Botón “Discuss our scope”:** está repetido excesivamente y actualmente solo abre Outlook para enviar un correo. Revisar dónde es realmente necesario y evitar incluirlo indiscriminadamente.
4. **Projects:** el diseño de la página general actual se ve mucho más limpio que el de Framer. Falta una página de detalle por proyecto con más información e imágenes.
5. **Contact:** incluir información de los headquarters y de las oficinas de The Woodlands, una opción para enviar un correo a PARPAL y líneas telefónicas. Los datos concretos deben confirmarse antes de publicarse.
6. **Imágenes:** hay demasiadas imágenes repetidas. Reducir la reutilización y aprovechar las imágenes disponibles en Framer.

## Último ajuste de carruseles

Las primeras vistas de las tres áreas se reorganizaron según las capturas de Framer proporcionadas: breadcrumb Servicios / Área, título compacto, descripción e imagen/video en una columna centrada de 1040px. El contexto adicional va después del medio. Verificado en EN/ES a 320, 390, 768, 1024 y 1440px. No cambia el diseño de las tres áreas en Services ni los carruseles.

El usuario reemplazó el avance cada cuatro segundos por movimiento continuo e infinito, sin botón de pausa/reproducción ni detención al pasar el cursor o dar foco. Móvil incluye barra de desplazamiento para retroceder y swipe nativo; al soltar continúa. Referencia: PARPAL Corre proporcionada por el usuario. Implementado y comprobado en tres áreas, EN/ES y móvil/escritorio.

## Home: About después del hero

Autorizado en el chat Correcciones de Home. Se reemplazó el bloque disperso «Engineering meets field experience.» por el título y párrafo de la captura del usuario («Where Engineering Meets Construction»), con Contact Us y Our Team enlazados a Contacto y Equipo. Título, párrafo y acciones comparten columna, junto a la fotografía de cimentaciones existente. En móvil el contenido se apila y las acciones ocupan el ancho disponible. Implementado en EN/ES; cambios en el generador, contenido y estilos locales. Framer no se ha modificado.
