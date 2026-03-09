class Figura {
  calcularArea(): number {
    return 0; // Método base que será sobrescrito
  }
}

class Rectangulo extends Figura {
  constructor(
    public base: number,
    public altura: number
  ) {
    super(); // Llama al constructor de la clase padre (Figura)
    if (base <= 0 || altura <= 0) {
      throw new Error("Las dimensiones del rectángulo deben ser mayores a 0");
    }
  }

  calcularArea(): number {
    return this.base * this.altura;
  }
}

class Circulo extends Figura {
  constructor(
    public radio: number
  ) {
    super();
    if (radio <= 0) {
      throw new Error("El radio del círculo debe ser mayor a 0");
    }
  }

  calcularArea(): number {
    // Usamos Math.PI y elevamos el radio al cuadrado
    return Math.PI * (this.radio * this.radio); 
  }
}

// --- Ejemplo de uso ---
try {
  const rectangulo = new Rectangulo(10, 5);
  console.log(`Área del rectángulo: ${rectangulo.calcularArea()}`);

  const circulo = new Circulo(3);
  console.log(`Área del círculo: ${circulo.calcularArea().toFixed(2)}`); // toFixed(2) para redondear a 2 decimales
} catch (error) {
  console.log(error.message);
}