# Home — áreas con transición fotográfica suave

Se reemplaza únicamente el bloque de servicios después de About, en ES/EN. Se conservan el hero y los cambios locales anteriores.

- Tres áreas: Oil & Gas, Industrial y Design, con fotografías y descripciones existentes.
- Cada área permanece fija durante 4000 ms. La siguiente fotografía se descubre verticalmente durante 650 ms, con aceleración y frenado suaves. El panel de texto mantiene su posición y tamaño, y sus contenidos cambian con un fundido breve. Sin giros, perspectiva 3D ni desplazamiento continuo.
- Bucle infinito en ambos sentidos. Sin botones ni desplazamiento progresivo continuo.
- La rueda cambia un área por gesto dentro de la imagen. El gesto vertical táctil cambia un área por deslizamiento. Tras soltar, el automático sigue en la última dirección indicada.
- El movimiento se detiene fuera de pantalla, con la pestaña oculta, al enfocar con teclado y con reducción de movimiento del sistema. Los enlaces de áreas inactivas quedan fuera del foco. Con reducción de movimiento, los cambios manuales son inmediatos.
- Sin JavaScript, las tres áreas se muestran como una lista normal.

Validación: comprobación existente de las 14 páginas y pruebas del controlador con temporizadores para los 4000 ms de lectura y 650 ms de revelado suave, bucle en ambos sentidos, rueda y reanudación, gesto táctil sostenido y liberación, foco, pestaña oculta y reducción de movimiento. No se ejecutó una auditoría completa del sitio.

Revisión visual: capturas Chrome de escritorio 1440×900 y móvil 390×844, con fotografía completa y panel de texto fijo durante las pausas.
