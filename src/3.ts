class Producto {
  constructor(
    public nombre: string,
    public precio: number
  ) {
    if (precio <= 0) {
      throw new Error("El precio del producto debe ser mayor a 0");
    }
  }

  calcularPrecioFinal(): number {
    return this.precio;
  }
}

class ProductoDigital extends Producto {
  calcularPrecioFinal(): number {
    // El producto digital no tiene recargo
    return this.precio; 
  }
}

class ProductoFisico extends Producto {
  calcularPrecioFinal(): number {
    const recargoEnvio = 5.00; // Recargo fijo por ser físico
    return this.precio + recargoEnvio; 
  }
}

// --- Ejemplo de uso ---
try {
  const juegoDigital = new ProductoDigital("Minecraft", 25);
  console.log(`Precio final digital: $${juegoDigital.calcularPrecioFinal()}`);

  const tecladoFisico = new ProductoFisico("Teclado Mecánico", 45);
  console.log(`Precio final físico (con envío): $${tecladoFisico.calcularPrecioFinal()}`);
} catch (error) {
  console.log(error.message);
}