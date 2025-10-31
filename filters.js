// --- Filtro por modalidad ---
const filterModalidad = document.querySelector('#filter-modalidad');

filterModalidad.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card');
  const selectedValue = filterModalidad.value;
  jobs.forEach(function (job) {
    const modalidad = job.dataset.modalidad;
    const isShow = selectedValue === '' || selectedValue === modalidad;
    job.classList.toggle('is-hidden', !isShow);
  });
});

// --- Filtro por nivel de experiencia ---
const filterNivel = document.querySelector('#filter-experience-level');

filterNivel.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card');
  const selectedValue = filterNivel.value.trim().toLowerCase();

  console.log("Filtro seleccionado:", selectedValue);

  jobs.forEach(function (job) {
    const nivel = job.dataset.nivel?.trim().toLowerCase() || '';
    console.log("Nivel del trabajo:", nivel);

    const isShow = selectedValue === '' || nivel.includes(selectedValue);

    job.classList.toggle('is-hidden', !isShow);
  });
});
