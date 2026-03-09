class CuentaBancaria {
  constructor(
    public titular: string,
    private saldo: number
  ) {}

  operacion(tipo: string, monto: number): string {
    switch (tipo) {
      case "depositar":
        this.saldo += monto;
        return `Saldo actual: ${this.saldo}`;

      case "retirar":
        if (monto > this.saldo) {
          return "Fondos insuficientes";
        } else {
          this.saldo -= monto;
          return `Saldo actual: ${this.saldo}`;
        }

      default:
        return "Operación no válida";
    }
  }
}

// Ejemplo de uso

const a = new CuentaBancaria('depositar', 100)
console.log(a.operacion('depositar', 100));

const cuenta = new CuentaBancaria("Juan Pérez", 1000);
console.log(cuenta.operacion("depositar", 500));

