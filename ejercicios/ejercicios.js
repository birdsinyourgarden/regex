// Ejercicio 1: Validar si un string contiene solo números
function soloNumeros(texto) {
  // Implementar usando RegEx
  return /^\d+$/.test(texto);
  // Ejemplo: soloNumeros("12345") => true
  // Ejemplo: soloNumeros("123a45") => false
}

console.log(soloNumeros("12345"));    
console.log(soloNumeros("123a45"));    

// Ejercicio 2: Contar cuántas vocales hay en un texto
function contarVocales(texto) {
  // Implementar usando RegEx con flag 'g' e 'i'
  const matches = texto.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
  // Ejemplo: contarVocales("Hola Mundo") => 4
}

console.log(contarVocales("Hola Mundo"));

// Ejercicio 3: Verificar si un string empieza con mayúscula
function empiezaConMayuscula(texto) {
  // Implementar usando RegEx
  return /^[A-Z]/.test(texto);
  // Ejemplo: empiezaConMayuscula("Hola") => true
  // Ejemplo: empiezaConMayuscula("hola") => false
}

console.log(empiezaConMayuscula("Hola"));
console.log(empiezaConMayuscula("hola"));

// Ejercicio 4: Extraer todos los números de un texto
function extraerNumeros(texto) {
  // Implementar usando match()
  return texto.match(/\d+/g) || [];
  // Ejemplo: extraerNumeros("Tengo 2 gatos y 3 perros") => ["2", "3"]
}

console.log(extraerNumeros("Tengo 2 gatos y 3 perros"));
console.log(extraerNumeros("Hola"));

// Ejercicio 5: Reemplazar espacios por guiones
function espaciosAGuiones(texto) {
  // Implementar usando replace()
  return texto.replace(/\s+/g, '-')
  // Ejemplo: espaciosAGuiones("hola mundo") => "hola-mundo"
}

console.log(espaciosAGuiones("hola mundo"));

// Ejercicio 6: Validar formato de email básico
function validarEmail(email) {
  // Validar formato usuario@dominio.com
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  // Ejemplo: validarEmail("juan@gmail.com") => true
  // Ejemplo: validarEmail("juan@gmail") => false
}

console.log(validarEmail("juan@gmail.com"));
console.log(validarEmail("juan@gmail"));
console.log(validarEmail("juan@@gmail"));
console.log(validarEmail("juan gmail"));
console.log(validarEmail("@gmail"));

// Ejercicio 7: Validar formato de teléfono español
function validarTelefonoES(telefono) {
  // Validar formato: 9 dígitos o +34 seguido de 9 dígitos
  return /^(\+34)?[6-7]\d{8}$/.test(telefono);
  // Ejemplo: validarTelefonoES("612345678") => true
  // Ejemplo: validarTelefonoES("+34612345678") => true
}

console.log(validarTelefonoES("612345678"));
console.log(validarTelefonoES("+34612345678"));
console.log(validarTelefonoES("+3461234567"));
console.log(validarTelefonoES("3461234567"));
console.log(validarTelefonoES("1234567"));
console.log(validarTelefonoES("61234567"));

// Ejercicio 8: Extraer hashtags de un tweet
function extraerHashtags(tweet) {
  // Extraer todas las palabras que empiecen con #
  return tweet.match(/#\w+/g) || [];
  // Ejemplo: extraerHashtags("Me encanta #JavaScript y #coding") 
  // => ["#JavaScript", "#coding"]
}

console.log(extraerHashtags("Me encanta #JavaScript y #coding"));

// Ejercicio 9: Validar contraseña segura
function validarPassword(password) {
  // Al menos 8 caracteres, una mayúscula, una minúscula, un número
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
  // Ejemplo: validarPassword("Pass123word") => true
  // Ejemplo: validarPassword("password") => false
}

console.log(validarPassword("Pass123word"));
console.log(validarPassword("password"));
console.log(validarPassword("pass"));
console.log(validarPassword("123456789"));
console.log(validarPassword("1.34+6789"));
console.log(validarPassword("Pa2"));

// Ejercicio 10: Censurar palabras prohibidas
function censurarPalabras(texto, palabrasProhibidas) {
  // Reemplazar palabras prohibidas por asteriscos
  let resultado = texto;
  palabrasProhibidas.forEach(palabra => {
    const regex = new RegExp(palabra, 'gi');
    resultado = resultado.replace(regex, '*'.repeat(palabra.length))
  });
  return resultado;

  // Ejemplo: censurarPalabras("esto es malo", ["malo"]) 
  // => "esto es ****"
}

console.log(censurarPalabras("esto es malo", ["malo"]));

// Ejercicio 11: Extraer URLs de un texto
function extraerURLs(texto) {
  // Extraer todas las URLs (http:// o https://)
  return texto.match(/https?:\/\/[^\s]+/g) || [];
  // Ejemplo: extraerURLs("Visita https://google.com y http://github.com")
  // => ["https://google.com", "http://github.com"]
}

console.log(extraerURLs("Visita https://google.com y http://github.com"));

// Ejercicio 12: Validar formato de fecha DD/MM/YYYY
function validarFecha(fecha) {
  // Validar formato DD/MM/YYYY
  return /^\d{2}\/\d{2}\/\d{4}/.test(fecha);
  // Ejemplo: validarFecha("25/12/2024") => true
  // Ejemplo: validarFecha("2024-12-25") => false
}

console.log(validarFecha("25/12/2024"));
console.log(validarFecha("25/12-2024"));
console.log(validarFecha("25-12-2024"));
console.log(validarFecha("25-12/2024"));
console.log(validarFecha("5-12/2024"));

// Ejercicio 13: Validar formato de tarjeta de crédito
function validarTarjeta(numero) {
  // Validar 16 dígitos, opcionalmente separados por espacios o guiones
  return /^(\d{4})([ -]?)\d{4}\2\d{4}\2\d{4}$/.test(numero);
  // Ejemplo: validarTarjeta("1234-5678-9012-3456") => true
  // Ejemplo: validarTarjeta("1234 5678 9012 3456") => true
}

console.log(validarTarjeta("1234 5678-9012-3456"));
console.log(validarTarjeta("1234- 5678- 9012- 3456"));
console.log(validarTarjeta("1234 5678 9012 3456"));
console.log(validarTarjeta("1234 --5678 9012 3456"));

// Ejercicio 14: Extraer nombres de usuario de menciones
function extraerMenciones(texto) {
  // Extraer @usuario (letras, números, guiones bajos)
  const matches = texto.match(/@([\w_]+)/g); 
  return matches ? matches.map(m => m.substring(1)) : [];

  // Ejemplo: extraerMenciones("Hola @juan_23 y @maria") 
  // => ["juan_23", "maria"]
}

console.log(extraerMenciones("Hola @juan_23 y @maria"));

// Ejercicio 15: Convertir texto a camelCase
function toCamelCase(texto) {
  // Convertir "hola mundo feliz" a "holaMundoFeliz"
    return texto.replace(/\s+(\w)/g, (match, letra) => letra.toUpperCase());
  // Pista: usar replace con función callback
}

console.log(toCamelCase("hola mundo feliz"));

// Ejercicio 16: Validar código postal español
function validarCodigoPostal(cp) {
  // 5 dígitos, primeros dos entre 01 y 52
  // Ejemplo: validarCodigoPostal("28001") => true
  // Ejemplo: validarCodigoPostal("99999") => false
}

// Ejercicio 17: Extraer información de HTML
function extraerTextoHTML(html) {
  // Eliminar todas las etiquetas HTML
  // Ejemplo: extraerTextoHTML("<p>Hola <b>mundo</b></p>") => "Hola mundo"
}

// Ejercicio 18: Validar formato de hora HH:MM
function validarHora(hora) {
  // Validar formato 00:00 a 23:59
  // Ejemplo: validarHora("14:30") => true
  // Ejemplo: validarHora("25:00") => false
}

// Ejercicio 19: Extraer parámetros de URL
function extraerParametrosURL(url) {
  // Extraer pares clave=valor de una URL
  // Ejemplo: extraerParametrosURL("http://example.com?id=123&nombre=Juan")
  // => { id: "123", nombre: "Juan" }
}

// Ejercicio 20: Validar NIF/NIE español
function validarNIF(nif) {
  // Validar formato: 8 dígitos + letra o letra + 7 dígitos + letra
  // Ejemplo: validarNIF("12345678Z") => true
  // Ejemplo: validarNIF("X1234567L") => true (NIE)
}