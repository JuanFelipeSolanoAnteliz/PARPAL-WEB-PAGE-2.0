# Home About — revisión

Alcance: únicamente About de Home, EN/ES. Tipo: service. Se mantiene la identidad existente (Manrope, azul noche y amarillo PARPAL) y el hero. No se rediseñan otras secciones ni Framer.

Contenido: título y párrafo exactos de la primera captura del usuario, con traducción al español. Voz directa y técnica. No se agregan datos ni cifras. La foto ya existe en el proyecto: `public/assets/images/areas/industrial-detail.jpeg`; no se incorpora stock nuevo.

Validación: `node scripts/build.mjs` y `node scripts/check.mjs` pasan: 14 páginas con idioma, h1, enlaces, recursos y anclas válidos. Copy-lint EN: 0 FAIL, 2 WARN. Se conserva el aviso por «Where Engineering Meets Construction» porque es el título expresamente solicitado; el aviso por dos títulos fragmentados corresponde a secciones existentes fuera del alcance.

Se revisó la captura de escritorio; después se amplió el ancho del título para evitar líneas innecesarias. La captura general advirtió carga diferida de civil.svg, mechanical.svg y engineering.svg, pertenecientes a Servicios. El chequeo visual general sigue pendiente de resultado; no equivale a una certificación del sitio completo.

El gate general se interrumpió tras varios minutos sin resultado; no produjo una línea GATE final. La validación visual en móvil y el gate quedan pendientes. La captura de escritorio sí se generó y revisó. No se declara GATE: PASS.
