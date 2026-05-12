// AL CARGAR PAGINA
document.addEventListener("DOMContentLoaded", mostrarEmpleados);


// VARIABLE GLOBAL PARA ACTUALIZAR
let indiceActualizar = -1;


// MOSTRAR FORMULARIO
function crearEmpleado() {

  document.getElementById('divAgregarEmpleado').style.display = 'block';

}


// FUNCION PARA CALCULAR 
function calcularAdicion(tipoBonificacion){

  let adicion = 0;

  if(tipoBonificacion == 'A'){

    adicion = 200000;

  }else if(tipoBonificacion == 'B'){

    adicion = 150000;

  }else if(tipoBonificacion == 'C'){

    adicion = 100000;

  }else if(tipoBonificacion == 'D'){

    adicion = 50000;

  }

  return adicion;

}



// FUNCION PARA CALCULAR SUELDO TOTAL
function calcularSueldoTotal(sueldoBase, tipoBonificacion){

  let adicion = calcularAdicion(tipoBonificacion);

  let sueldoTotal = parseFloat(sueldoBase) + adicion;

  return sueldoTotal;

}



// FUNCION TOTAL NOMINA
function hallarTotalNomina(){

  let empleados = JSON.parse(localStorage.getItem('empleados')) || [];

  let totalNomina = 0;

  empleados.forEach(emp => {

    totalNomina += calcularSueldoTotal(
      emp.sueldoBase,
      emp.tipoBonificacion
    );

  });

  return totalNomina;

}



// AGREGAR O ACTUALIZAR EMPLEADO
document.getElementById('formEmpleado').addEventListener('submit', function(e) {

  e.preventDefault();


  // VALIDAR CAMPOS VACIOS
  if(
  document.getElementById('cc').value == '' ||
  document.getElementById('nombresyApellidos').value.trim() == '' ||
  document.getElementById('direccion').value.trim() == '' ||
  document.getElementById('email').value.trim() == '' ||
  document.getElementById('telefono').value == '' ||
  document.getElementById('sueldoBase').value == ''
  ){

    alert("Todos los campos son obligatorios");

    return;

  }


  const empleado = new Empleado(

    document.getElementById('cc').value,
    document.getElementById('nombresyApellidos').value,
    document.getElementById('direccion').value,
    document.getElementById('email').value,
    document.getElementById('telefono').value,
    document.getElementById('sueldoBase').value,
    document.getElementById('tipoEmpleado').value,
    document.getElementById('tipoBonificacion').value

  );

  let empleados = JSON.parse(localStorage.getItem('empleados')) || [];


  // ACTUALIZAR
  if(indiceActualizar != -1){

    empleados[indiceActualizar] = empleado;

    localStorage.setItem('empleados', JSON.stringify(empleados));

    alert("Empleado actualizado correctamente");

    document.querySelector('#formEmpleado button').textContent =
      "Agregar Empleado";

    indiceActualizar = -1;

  }else{

    // AGREGAR
    empleados.push(empleado);

    localStorage.setItem('empleados', JSON.stringify(empleados));

    alert("Empleado agregado correctamente");

  }

  mostrarEmpleados();

  e.target.reset();

  // OCULTAR FORMULARIO
  document.getElementById('divAgregarEmpleado').style.display = 'none';

});




// MOSTRAR EMPLEADOS
function mostrarEmpleados() {

  const tbody = document.querySelector('#tablaEmpleados tbody');

  tbody.innerHTML = '';

  const empleados = JSON.parse(localStorage.getItem('empleados')) || [];


  // SI NO HAY EMPLEADOS
  if(empleados.length == 0){

    tbody.innerHTML = `
      <tr>
        <td colspan="12" class="text-center">
          No hay empleados registrados
        </td>
      </tr>
    `;

    document.getElementById('totalNomina').innerHTML =
      "Total Nómina Mensual: $ 0";

    return;

  }


  empleados.forEach((emp, index) => {

    let sueldoTotal = calcularSueldoTotal(
      emp.sueldoBase,
      emp.tipoBonificacion
    );

    const fila = `

      <tr>

        <td>${index + 1}</td>

        <td>${emp.cc}</td>

        <td>${emp.nombresyApellidos}</td>

        <td>${emp.direccion || ''}</td>

        <td>${emp.email}</td>

        <td>${emp.telefono}</td>

        <td>$ ${emp.sueldoBase}</td>

        <td>$ ${sueldoTotal}</td>

        <td>${emp.tipoEmpleado}</td>

        <td>${emp.tipoBonificacion}</td>

        <td>

          <button type="button"
            class="btn btn-warning"
            data-index="${index}">

            Actualizar

          </button>

        </td>

        <td>

          <button type="button"
            class="btn btn-danger"
            data-index="${index}">

            Eliminar

          </button>

        </td>

      </tr>
    `;

    tbody.innerHTML += fila;

  });


  // MOSTRAR TOTAL NOMINA
  document.getElementById('totalNomina').innerHTML =
    "Total Nómina Mensual: $ " + hallarTotalNomina();

}



// BUSCAR EMPLEADO
function BuscarEmpleado() {

  let filtro =
    document.getElementById('buscarEmpleado')
    .value
    .toLowerCase();

  let empleados =
    JSON.parse(localStorage.getItem('empleados')) || [];

  let encontrado =
    empleados.find(emp =>

      emp.cc.toString().includes(filtro) ||

      emp.nombresyApellidos.toLowerCase().includes(filtro) ||

      emp.email.toLowerCase().includes(filtro)

    );

  if(encontrado){

    // LLENAR MODAL
    document.getElementById('mostrarCC').value =
      encontrado.cc;

    document.getElementById('mostrarNombre').value =
      encontrado.nombresyApellidos;

    document.getElementById('mostrarDireccion').value =
      encontrado.direccion;

    document.getElementById('mostrarEmail').value =
      encontrado.email;

    document.getElementById('mostrarTelefono').value =
      encontrado.telefono;

    document.getElementById('mostrarSueldo').value =
      encontrado.sueldoBase;


    // CERRAR MODAL BUSCAR
    let modalBuscar = bootstrap.Modal.getInstance(
      document.getElementById('modalBuscarEmpleado')
    );

    modalBuscar.hide();


    // ABRIR MODAL EMPLEADO
    let modalEmpleado = new bootstrap.Modal(
      document.getElementById('modalEmpleadoEncontrado')
    );

    modalEmpleado.show();


    // LIMPIAR BUSQUEDA
    document.getElementById('buscarEmpleado').value = '';

  }else{

    alert("Empleado no encontrado");

  }

}




// ELIMINAR EMPLEADO
document.addEventListener('click', function(e){

  if(e.target.classList.contains('btn-danger')){

    let index = e.target.getAttribute('data-index');

    let empleados =
      JSON.parse(localStorage.getItem('empleados')) || [];

    let confirmar =
      confirm("¿Desea eliminar este empleado?");

    if(confirmar){

      empleados.splice(index, 1);

      localStorage.setItem(
        'empleados',
        JSON.stringify(empleados)
      );

      mostrarEmpleados();

      alert("Empleado eliminado correctamente");

    }

  }

});




// ACTUALIZAR EMPLEADO
document.addEventListener('click', function(e){

  if(e.target.classList.contains('btn-warning')){

    let index = e.target.getAttribute('data-index');

    let empleados =
      JSON.parse(localStorage.getItem('empleados')) || [];

    let emp = empleados[index];


    // GUARDAR INDICE PARA ACTUALIZARs
    indiceActualizar = index;


    // LLENAR FORMULARIO
    document.getElementById('cc').value = emp.cc;

    document.getElementById('nombresyApellidos').value =
      emp.nombresyApellidos;

    document.getElementById('direccion').value =
      emp.direccion;

    document.getElementById('email').value =
      emp.email;

    document.getElementById('telefono').value =
      emp.telefono;

    document.getElementById('sueldoBase').value =
      emp.sueldoBase;

    document.getElementById('tipoEmpleado').value =
      emp.tipoEmpleado;

    document.getElementById('tipoBonificacion').value =
      emp.tipoBonificacion;


    // MOSTRAR FORMULARIO
    document.getElementById('divAgregarEmpleado').style.display =
      'block';


    // CAMBIAR TEXTO BOTON
    document.querySelector('#formEmpleado button').textContent =
      "Actualizar Empleado";

  }

});