// Boton aplicar a oferta de trabajo
const jobListingSection = document.querySelector('.jobs-listings')

jobListingSection.addEventListener('click', function (event) {
    const element = event.target

    if (element.classList.contains('button-apply-job')) {
        element.textContent = '¡Aplicado!'
        element.classList.add('is-applied')
        element.disabled = true
    }
})
