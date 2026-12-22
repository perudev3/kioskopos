import Swal from 'sweetalert2'

export const saved = title => Swal.fire({ toast: true, position: 'top-end', icon: 'success', title, showConfirmButton: false, timer: 2500 })

// Lleva al formulario cargado con el registro a editar
export const scrollToForm = () => requestAnimationFrame(() => {
  document.querySelector('.form-grid, .advanced-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
})
