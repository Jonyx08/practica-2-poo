class Persona {
  constructor(
    public nombre: string,
    public edad: number
  ) {
    // Validación en la clase base
    if (edad <= 0) {
      throw new Error("La edad debe ser mayor a 0");
    }
  }

  mostrarRol(): string {
    return "Soy una persona genérica";
  }
}

class Estudiante extends Persona {
  mostrarRol(): string {
    return `Soy Estudiante. Mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
  }
}

class Docente extends Persona {
  mostrarRol(): string {
    return `Soy Docente. Mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
  }
}

// --- Ejemplo de uso ---
try {
  const estudiante = new Estudiante("Carlos", 20);
  console.log(estudiante.mostrarRol());

  const docente = new Docente("Ana", 45);
  console.log(docente.mostrarRol());

  // Esto lanzará el error de validación
  // const errorPersona = new Estudiante("Luis", 0); 
} catch (error) {
  console.log(error.message);
}