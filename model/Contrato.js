class Contrato extends Empleado {
    constructor(cc,nombresyApellidos,direcion,email,telefono,sueldoBase,tipoEmpleado,tipoBonificacion,tiempoContrato){
        super(cc,nombresyApellidos,direcion,email,telefono,sueldoBase,tipoEmpleado,tipoBonificacion);
        this.tiempoContrato=tiempoContrato;
    }
}
