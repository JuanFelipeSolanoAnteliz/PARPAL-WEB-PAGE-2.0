# Web audit — PARPAL

Fecha: 29 de noviembre de 2026. Comparación solicitada contra https://3ztl3t18-5500.use2.devtunnels.ms/public/en/index.html.

## Conclusión

La referencia y el proyecto local parecen ser la misma implementación o versiones prácticamente idénticas. No hay evidencia de una ventaja de diseño local frente a esa URL. El objetivo de conservar contenido está satisfecho en los elementos comparados; el de superar visualmente la referencia aún necesita una fase de diseño.

No se modificó la web. No se implementaron pendientes de CORRECCIONES.md.

## Método y alcance

Dos evaluaciones independientes: A /root/design_review (diseño y UX desde fuentes), B /root/technical_audit (detector y comprobación técnica). El agente principal verificó ambas webs en navegador. A no pudo abrir su navegador; B no produjo overlay. No se presenta su puntuación heurística provisional como medición visual definitiva.

Skills consultadas: design-taste-frontend, emil-design-eng, ui-ux-pro-max e Impeccable local 4.11.1 y plugin 4.3.1. Se priorizó la versión local y el requisito del usuario de conservar textos e imágenes. No se aplicaron reglas de generación de copy, imágenes nuevas o cambio de identidad. La búsqueda Python de UI/UX Pro Max no pudo ejecutarse porque python no está en PATH; sus criterios de revisión se aplicaron como guía general, no como resultados de su base de datos.

## Paridad de contenido

| Página | EN | ES |
|---|---|---|
| Home | Texto de main y rutas de imágenes coinciden | Coinciden |
| Services | Coinciden | Coinciden |
| Projects | Coinciden | Coinciden |
| Careers | Coinciden | Coinciden |
| Oil & Gas | Coinciden | Revisión adicional confirmó texto visible y rutas originales coincidentes |
| Industrial | Coinciden | Coinciden |
| Design | Coinciden | Coinciden |

Se comparó texto DOM normalizado y rutas relativas de imágenes. En EN también coincidieron las rutas de video/source. La portada contiene 14 elementos img, incluidos logotipos e iconos. No se verificó igualdad binaria de imágenes ni videos: una ruta igual no garantiza bytes iguales. Los clones y el contador de los carruseles son estado dinámico; una diferencia inicial en Oil & Gas ES se resolvió al revisar de nuevo los originales, excluyendo clones.

## Diseño, UI y UX

La dirección actual es coherente: azul noche, amarillo de acción, Manrope, fotografía de campo y superficies abiertas. Services tiene áreas reconocibles y grandes fotografías; Projects evita encerrar todo en tarjetas. Conviene conservar estas decisiones y mejorar composición, ritmo y recorridos con el mismo material.

| Prioridad | Antes: situación observada | Después: recomendación | Motivo |
|---|---|---|---|
| P1 | Carruseles avanzan continuamente sin pausa e ignoran reduced motion | Proponer un modo estable para movimiento reducido y control de pausa | Conflicto con accesibilidad y lectura; el movimiento fue pedido previamente, por lo que no se revierte en esta auditoría |
| P2 | Hero muy dominante y largo en pantallas estrechas | Ajustar escala, medida y espaciado manteniendo todas las palabras | Facilitar llegar a la acción y dar más espacio a la fotografía |
| P2 | Home presenta cuatro grupos; Services presenta tres áreas y diez servicios | Hacer visible la relación mediante agrupación y enlaces | Reducir el esfuerzo de entender las capacidades |
| P2 | Discuss your scope lleva a correo o a Contact según la ubicación | Unificar destino conservando la etiqueta | Hacer predecible el resultado sin cambiar textos |
| P2 | Projects usa h3 después de h1 | Usar h2 en la página general y mantener h3 en Home | Mejorar navegación por encabezados sin cambiar la apariencia |
| P2 | Hero de 566.570 bytes sin srcset; videos de unos 80,8 y 35,6 MB | Variantes responsive y codificaciones más ligeras del mismo material | Mejor experiencia con conexiones de campo |
| P2 | Carruseles mantienen RAF fuera de pantalla | Suspender trabajo fuera del viewport | Reducir consumo sin alterar el movimiento visible acordado |
| P3 | Company aparece como página actual en Home | Revisar aria-current para una sección interna | Comunicar ubicación con precisión |

En Home a 390px no se observó overflow y el CTA principal estaba dentro de la altura de 844px (posición medida aproximadamente y=570–624). Por tanto no se afirma que el CTA esté oculto en ese tamaño. La captura inicial más estrecha sí muestra una composición mucho más larga. Services se comprobó a 320, 390, 768, 1024 y 1440px: sin overflow horizontal ni imágenes completas con naturalWidth=0. Eso no certifica todos los componentes ni todas las páginas.

### Recorridos

- Compras/gerente de proyecto: puede identificar áreas y proyectos; se beneficiaría de una conexión visual más clara entre capacidades generales y servicios concretos.
- Candidato móvil: idiomas y envío por correo están presentes; conviene mantener explícito que la acción abre un cliente de correo.
- Teclado y sensibilidad al movimiento: foco visible y disclosures nativos ayudan; el movimiento continuo es el riesgo principal.

## Auditoría técnica

| Dimensión | Nota orientativa | Evidencia y límites |
|---|---|---|
| Accesibilidad | 2/4 | Foco y semántica nativa; movimiento sin pausa y jerarquía Projects |
| Rendimiento | 3/4 | Sitio estático sin dependencias; medios grandes y RAF fuera de pantalla |
| Sistema visual | 3/4 | Tokens e identidad coherente; documentación y valores CSS con diferencias |
| Responsive | 3/4 | Services sin overflow en cinco anchos; no prueba táctil física |
| Integridad | 3/4 | Contenido específico y controles reales; destinos CTA inconsistentes |
| Total orientativo | 14/20 | Buena base con debilidades concretas; no es certificación WCAG |

node scripts/check.mjs aprobó 14 páginas. El detector encontró 54 señales: 31 de tamaño tipográfico, 11 de color, 10 de padding y 2 saltos de encabezados. Los avisos tipográficos/de color no prueban falta de contraste; los 10 de padding parecen falsos positivos por espaciado en descendientes. Los saltos de Projects sí se confirmaron. Resultado completo: web-audit-detector.json.

No se ejecutó Lighthouse, contraste sobre píxeles, prueba táctil física ni verificación exhaustiva de teclado. No se inyectaron overlays. Se reutilizó el servidor existente en 4173; el intento de iniciar otro terminó por puerto ocupado. No se detuvo el servidor ajeno. Se restableció el viewport del navegador.

## Orden de trabajo recomendado

1. Conservar el inventario actual como línea base de paridad de contenido.
2. Refinar el hero y el ritmo de Home con las mismas palabras y fotografías ($impeccable typeset/layout).
3. Clarificar la relación entre áreas y servicios y uniformar destinos CTA ($impeccable harden).
4. Resolver encabezados, variantes de imágenes y trabajo de carrusel fuera de pantalla ($impeccable optimize).
5. Revisar con el usuario el conflicto entre movimiento continuo aprobado y accesibilidad antes de cambiar esa conducta.
6. Terminar con $impeccable polish y repetir revisión responsive, teclado y comparación de contenido.

Team incompleto, detalles de proyectos y contactos adicionales siguen registrados en CORRECCIONES.md. No se presentan como diferencias respecto a la URL comparada: no se comprobó que esta aporte más contenido.

Preguntas omitidas: la comparación quedó definida y se completó sin necesitar aclaraciones.
