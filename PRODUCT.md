# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Entrega actual: HTML, CSS y JavaScript estáticos, con contenido bilingüe y plantillas compartidas en tiempo de generación. Node.js se usa únicamente como herramienta de desarrollo para generar y previsualizar archivos; no es un backend de aplicación. La futura aplicación existente podría usar Node.js y Express, pero no está confirmado. No elegir todavía motor de plantillas, autenticación, API ni backend. Reemplaza visualmente al sitio actual de Framer; la publicación se decidirá por separado.

## Users

**Principal: clientes industriales.** Gerentes de proyecto, compras y contratistas generales de operadores midstream y oil & gas, y de clientes industriales y comerciales del Permian Basin y West Texas. Llegan a evaluar si PARPAL puede ejecutar un proyecto EPC pequeño o mediano (de concepto a construcción) con rapidez, seguridad y calidad, y, si les convence, abren una conversación o piden una cotización.

**Secundaria: candidatos de oficio.** Aprendices y trabajadores de campo (ironworker, welder, operador de equipo pesado, cement mason, laborer) que buscan empleo en obras de West Texas, por ejemplo en Barstow, TX. Buena parte de este público, y del personal de campo de la región, habla español.

## Product Purpose

Sitio corporativo bilingüe (ES/EN) de PARPAL Engineers & Constructors. Tiene dos trabajos, en este orden:

1. **Credibilidad:** que un cliente industrial confirme la experiencia, la capacidad y la ejecución real de PARPAL (proyectos, alcance y equipo).
2. **Conversión:** convertir esa confianza en solicitudes de cotización o en conversaciones de proyecto.

Además, recluta personal de campo con una sección de empleo.

Una visita exitosa termina en una solicitud de cotización o de contacto de un cliente calificado, o en una postulación de un candidato.

## Positioning

"High-Velocity EPC for the Permian Basin." Es un EPC midstream y comercial con base en Midland, TX ("Based in Midland, built for West Texas"), que lleva proyectos pequeños y medianos de concepto a construcción con equipos propios de ingeniería y de campo bajo un mismo techo ("Where Engineering Meets Construction"). Promete la agilidad de una empresa pequeña, sin burocracia corporativa, y con la capacidad de ejecución de una contratista establecida.

## Operating Context

- Los proyectos son de modalidad lump-sum o turnkey en instalaciones activas de gas y midstream: estaciones, plantas de procesamiento y expansiones de capacidad.
- El trabajo típico combina civil (hydrovac, grading, pilotes helicoidales, sonotubes, cimentaciones de concreto reforzado), estructura (pipe racks de acero), mecánica y tubería (ASME B31.3), montaje de equipos (compresores, knockout drums, VRU, bombas, line heaters, tanques), eléctrica e instrumentación, NDT, pruebas hidrostáticas y apoyo al comisionamiento.
- El entorno exige seguridad: monitoreo perimetral de H2S, trabajo dentro de sitios en operación y plazos estrictos.
- Proceso declarado: 01 Project Assessment → 02 Engineering & Preparation → 03 Field Execution.
- El cliente suele evaluar desde la oficina o desde el campo, a menudo en el móvil, y comparte el enlace dentro de su equipo de compras o de proyecto.

## Capabilities and Constraints

**Servicios** (nombres actuales):
- Shutdown & Specialized Field Services
- Concrete Works & Foundations
- Equipment Installation & Setting
- Process & Mechanical Engineering
- Civil Works & Earthworks
- P&ID & Engineering Documentation
- 3D Modeling, Layout & BIM Coordination
- Piping & Structural Design
- Pipe Fabrication & Installation
- Structural Steel Fabrication & Erection

El usuario confirma como núcleo: estimación / quantity take-off (QTO), construcción civil y montaje mecánico. Áreas: Energy Infrastructure (Oil & Gas), Industrial Execution (Industrial) y Engineering & Design (Design).

**Restricciones:**
- Es bilingüe ES/EN de verdad: ambos idiomas completos y con paridad de contenido, no una traducción parcial.
- La sede y la única oficina declarada es Midland, TX. El contacto es info@parpalco.com y el de empleo hr@parpalco.com. No hay teléfono ni dirección exacta publicados.
- Las vacantes enlazan a descripciones en PDF y a LinkedIn.

**Pendiente:**
- Confirmar el stack de la aplicación existente antes de elegir adaptadores o motor de plantillas.
- La entrega estática usa enlaces de correo para contacto y talento. Formularios, almacenamiento y envíos de servidor quedan fuera de esta fase.
- Definir hosting y deploy.
- Decidir si "Estimación / QTO" se presenta como servicio independiente; hoy no aparece con ese nombre en el sitio actual.

## Brand Commitments

- **Nombre:** PARPAL Engineers & Constructors (en LinkedIn, PARPAL LLC).
- **Logo y marca:** existen y se deben respetar. El logo horizontal entregado por el usuario está en `public/assets/images/logos/amarillo.png`; los colores y la tipografía de la interfaz están documentados en `DESIGN.md`.
- **Voz:** profesional, directa, práctica y confiable, sin relleno corporativo. Lemas vigentes: "High-Velocity EPC for the Permian Basin", "Where Engineering Meets Construction", "Built for projects that demand performance.", "Execution built on precision and field expertise."
- **Valores:** Quality, Commitment, Safety, Integrity, Teamwork, Leadership.

## Evidence on Hand

- **Cifras confirmadas para publicar:** 700+ proyectos exitosos, 150+ empleados directos y 50+ clientes.
- **Proyecto "West Pyote Station – Energy Transfer Facility"** (cliente Energy Transfer, abril de 2026): turnkey lump-sum, upgrade completo de civil, estructura, mecánica, tubería, eléctrica e instrumentación. Incluyó la reubicación de un flare system de 45 pies y monitoreo de H2S, y se terminó dentro de un plazo estricto.
- **Proyecto "B4LTW Capacity Expansion – Civil & Mechanical"** (sitio activo de Energy Transfer, agosto de 2025): expansión lump-sum de una planta de procesamiento de gas, con tubería según ASME B31.3, compresores, VRU, NDT, pruebas hidrostáticas y apoyo al comisionamiento.
- **Equipo:** existe una página de equipo con biografías y años individuales de experiencia (de 10+ a 25+).
- **Fotos reales de obra y galerías de proyecto:** las imágenes de West Pyote y B4LTW están en `public/assets/images/portfolio/`; la Home usa sus portadas respectivas.
- **Vacantes actuales:** 5 de aprendiz en Barstow, TX (Ironworker, Heavy Equipment Operator, Cement Mason, Construction Laborer y Welder), con descripciones en PDF.

**Lo que no existe y no se debe fabricar:** año de fundación, certificaciones de empresa (ISO, API, etc.), estadísticas de seguridad (TRIR, EMR, horas sin incidentes), testimonios, logos de clientes más allá de Energy Transfer, teléfono y dirección exacta. Si una sección los necesita, se deja un espacio marcado como pendiente.

**Limpieza heredada:** el sitio actual tiene restos de plantilla que no se deben migrar. Por ejemplo, el texto sobre "real estate", "Contact me on", los slugs de servicios que no coinciden con su nombre, las páginas Blog, Shop y Home V2/V3, y un bloque "Trusted by" sin logos.

## Product Principles

1. **La prueba manda sobre la promesa.** Cada afirmación se apoya en un proyecto, un alcance técnico, una cifra confirmada o una persona del equipo. Lo que no se puede probar no se dice.
2. **Hablar como el campo.** Se usa la terminología real del cliente (lump-sum, ASME B31.3, VRU, hydrotest, H2S), sin genéricos de agencia, para que un gerente de proyecto reconozca a alguien que ya hizo el trabajo.
3. **Velocidad también en la web.** "High-Velocity" se demuestra con un sitio rápido, liviano y directo, que lleva a la cotización en pocos pasos y funciona bien en el móvil y con mala señal en campo.
4. **Dos idiomas, un mismo estándar.** El español no es un anexo: clientes y personal de campo reciben la misma calidad de contenido.
5. **Local por encima de genérico.** Midland, el Permian Basin y West Texas son parte de la identidad, no un dato de pie de página.

## Accessibility & Inclusion

- Se busca cumplir WCAG 2.2 AA.
- Debe leerse bien en el móvil, a pleno sol y con conexión limitada en campo.
- Cada idioma necesita el atributo `lang` correcto, un selector de idioma claro y URLs separadas por idioma.
