document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }
  document.querySelectorAll('[data-open]').forEach(b =>
    b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal()));
  document.querySelectorAll('[data-close]').forEach(b =>
    b.addEventListener('click', () => b.closest('dialog').close()));
  document.querySelectorAll('dialog').forEach(d =>
    d.addEventListener('click', e => { if (e.target === d) d.close(); }));

  const form = document.getElementById('form');
  const rules = {
    nombre: v => v.trim().length >= 2 || 'Escribe tu nombre (mínimo 2 letras).',
    correo: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Escribe un correo válido, por ejemplo nombre@dominio.com.',
    mensaje: v => v.trim().length >= 10 || 'Escribe un mensaje de al menos 10 caracteres.'
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true, data = {};
    for (const k in rules) {
      const el = form.elements[k], res = rules[k](el.value);
      document.getElementById('e-' + k).textContent = res === true ? '' : res;
      el.classList.toggle('bad', res !== true);
      if (res !== true) ok = false;
      data[k] = el.value.trim();
    }
    if (!ok) return;
    const body = encodeURIComponent(data.mensaje + '\n\n' + data.nombre + ' (' + data.correo + ')');
    location.href = 'mailto:katherineximenacr@gmail.com?subject=' + encodeURIComponent('Contacto desde tu portafolio') + '&body=' + body;
    document.getElementById('ok').textContent = 'Listo, se abrió tu app de correo para enviar el mensaje.';
    form.reset();
  });
});
