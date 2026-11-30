export function renderHero(lang) {
  const es = lang === 'es';
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15m-6-7 7 7-7 7"/></svg>';
  return `<section class="hero hero--field" aria-labelledby="field-title">
    <div class="wrap field-layout">
      <div class="field-dateline"><span>${es ? 'Ingeniería + construcción' : 'Engineering + construction'}</span><span>Midland, Texas <i aria-hidden="true"></i> Permian Basin</span></div>
      <div class="field-title-row"><h1 id="field-title"><span>${es ? 'Del plano' : 'From plans'}</span><span>${es ? 'al campo.' : 'to the field.'}</span></h1><div class="field-mark" aria-hidden="true"><span>E</span><span>P</span><span>C</span></div></div>
      <div class="field-bottom">
        <a class="field-photo" href="projects.html" aria-label="${es ? 'Ver proyectos de PARPAL' : 'View PARPAL projects'}"><img src="../assets/images/field-optimized.jpg" width="1600" height="900" alt="${es ? 'Equipo de PARPAL trabajando en el montaje de tubería industrial' : 'PARPAL crew working on industrial piping installation'}" fetchpriority="high" decoding="async"><span class="field-photo-arrow">${arrow}</span></a>
        <div class="field-rail"><p>${es ? 'Ingeniería y construcción EPC para proyectos midstream e industriales en el oeste de Texas.' : 'EPC engineering and construction for midstream and industrial projects across West Texas.'}</p><div class="field-actions"><a class="field-primary" href="#contact">${es ? 'Hablemos de tu proyecto' : 'Let’s talk about your project'}${arrow}</a><a class="field-secondary" href="services.html">${es ? 'Ver capacidades' : 'View capabilities'}${arrow}</a></div><span class="field-signature">PARPAL<br>ENGINEERS & CONSTRUCTORS</span></div>
      </div>
      <ol class="field-process"><li><span>01</span>${es ? 'Ingeniería' : 'Engineering'}</li><li><span>02</span>${es ? 'Preparación' : 'Preparation'}</li><li><span>03</span>${es ? 'Ejecución en campo' : 'Field execution'}</li></ol>
    </div>
  </section>`;
}
