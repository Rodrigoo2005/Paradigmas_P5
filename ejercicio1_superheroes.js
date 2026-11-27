const logic = require("logicjs");
const { lvar, eq, and, or, run } = logic;

// ==============================
// VARIABLES LOGICAS
// ==============================
const heroe = lvar();
const aliado = lvar();
const enemigo = lvar();

// ==============================
// RELACIONES (HECHOS / REGLAS)
// ==============================

// x es aliado de y
function esAliado(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Robin")),
        and(eq(x, "Iron Man"), eq(y, "Spider-Man")),
        and(eq(x, "Wonder Woman"), eq(y, "Superman"))
    );
}

// x es enemigo de y
function esEnemigo(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Joker")),
        and(eq(x, "Spider-Man"), eq(y, "Green Goblin")),
        and(eq(x, "Superman"), eq(y, "Lex Luthor"))
    );
}

// x es mentor de y
function esMentor(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Robin")),
        and(eq(x, "Iron Man"), eq(y, "Spider-Man"))
    );
}

// ==============================
// CONSULTAS
// ==============================

// 1. Encontrar todos los aliados de Batman
console.log("Aliados de Batman:", run(esAliado("Batman", aliado), aliado));

// 2. Encontrar todos los enemigos de Superman
console.log("Enemigos de Superman:", run(esEnemigo("Superman", enemigo), enemigo));

// 3. Quien es mentor de Spider-Man?
console.log("Mentor de Spider-Man:", run(esMentor(heroe, "Spider-Man"), heroe));

// 4. Mostrar todos los pares heroe-aliado que existen en la base de conocimiento
console.log("Pares heroe-aliado:", run(esAliado(heroe, aliado), [heroe, aliado]));