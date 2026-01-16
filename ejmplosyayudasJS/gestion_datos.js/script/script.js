const save = document.getElementById('save');
const tbody = document.querySelector('tbody');

let registros = [];

try {
    registros = JSON.parse(localStorage.getItem('registros')) || [];
} catch (error) {
    registros = [];
    localStorage.removeItem('registros');
}


// =======================
// GENERAR ID ÚNICO
// =======================
function generarIdUnico() {
    let id;
    do {
        id = Math.floor(Math.random() * 9000) + 1000; // 1000 - 9999
    } while (registros.some(r => r.id === id));
    return id;
}

// =======================
// CARGAR TABLA AL INICIAR
// =======================
document.addEventListener('DOMContentLoaded', () => {
    tbody.innerHTML = "";
    registros.forEach(registro => agregarFila(registro));
});

// =======================
// GUARDAR REGISTRO
// =======================
save.addEventListener('click', () => {

    const text_name = document.getElementById('text_name');
    const text_lastname = document.getElementById('text_lastname');
    const text_email = document.getElementById('text_email');

    const nombre = text_name.value.trim();
    const apellido = text_lastname.value.trim();
    const email = text_email.value.trim();

    if (!nombre || !apellido || !email) {
    Swal.fire("Error", "Completa todos los campos", "error");
    return;
    }

    if (!email.includes('@')) {
    Swal.fire("Error", "El correo debe contener @", "error");
    return;
    }


    const nuevoRegistro = {
        id: generarIdUnico(),
        nombre,
        apellido,
        email
    };

    registros.push(nuevoRegistro);
    localStorage.setItem('registros', JSON.stringify(registros));

    agregarFila(nuevoRegistro);

    text_name.value = "";
    text_lastname.value = "";
    text_email.value = "";

    Swal.fire("¡Correcto!", "Registro guardado", "success");
});

// =======================
// AGREGAR FILA
// =======================
function agregarFila(registro) {
    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${registro.id}</td>
        <td>${registro.nombre}</td>
        <td>${registro.apellido}</td>
        <td>${registro.email}</td>
        <td>
            <button class="btn btn-info btn-sm ver">info</button>
            <button class="btn btn-warning btn-sm editar">Editar</button>
            <button class="btn btn-danger btn-sm eliminar">Eliminar</button>
        </td>
    `;
    tbody.appendChild(fila);
}

function agregarFila(registro) {
    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${registro.id}</td>
        <td>${registro.nombre}</td>
        <td>${registro.apellido}</td>
        <td>${registro.email}</td>
        <td>
            <button class="btn btn-warning btn-sm editar">Editar</button>
            <button class="btn btn-primary btn-sm modal-btn">Modal</button>
            <button class="btn btn-danger btn-sm eliminar">Eliminar</button>
        </td>
    `;
    tbody.appendChild(fila);
}

// =======================
// EVENTOS TABLA
// =======================
tbody.addEventListener('click', (e) => {
    const fila = e.target.closest('tr');
    if (!fila) return;

    const id = Number(fila.children[0].textContent);

    if (e.target.classList.contains('eliminar')) {
    Swal.fire({
        title: '¿Estás seguro?',
        text: 'Este registro se eliminará definitivamente',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            registros = registros.filter(r => r.id !== id);
            localStorage.setItem('registros', JSON.stringify(registros));
            fila.remove();

            Swal.fire(
                'Eliminado',
                'El registro fue eliminado correctamente',
                'success'
            );
        }
    });
}

    if (e.target.classList.contains('editar')) {
    const registro = registros.find(r => r.id === id);
    if (!registro) return;

    // Cargar datos en el formulario
    document.getElementById('text_name').value = registro.nombre;
    document.getElementById('text_lastname').value = registro.apellido;
    document.getElementById('text_email').value = registro.email;

    // Eliminar el registro actual (se volverá a guardar editado)
    registros = registros.filter(r => r.id !== id);
    localStorage.setItem('registros', JSON.stringify(registros));
    fila.remove();

    Swal.fire("Editar", "Modifica los datos y presiona Guardar", "info");
}

    if (e.target.classList.contains('modal-btn')) {
    const registro = registros.find(r => r.id === id);
    if (!registro) return;

    document.getElementById('modal-id').textContent = registro.id;
    document.getElementById('modal-nombre').textContent = registro.nombre;
    document.getElementById('modal-apellido').textContent = registro.apellido;
    document.getElementById('modal-email').textContent = registro.email;

    const modal = new bootstrap.Modal(document.getElementById('usuarioModal'));
    modal.show();
    }
});
