// Nombre de aula para mostrar: antepone "Aula" solo si el nombre no la incluye
// ("Aula 1 - 2º Piso", pero "Sin Aula" y "Aula Patio" quedan como están).
export const nombreAula = (aula) => /\baula\b/i.test(aula ?? "") ? aula : `Aula ${aula ?? ""}`
