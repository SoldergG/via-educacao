/**
 * O site escreve o nome do portal como "e-educa". Os textos da base de dados
 * podem trazer a grafia antiga, com @: é trocada aqui, sem tocar em endereços.
 */
const GRAFIA_ANTIGA = /(?<![\w.%+/-])e@educa®?(?!\.[a-z])/gi;

export function comMarca<T>(valor: T): T {
  if (typeof valor === "string") return valor.replace(GRAFIA_ANTIGA, "e-educa") as T;
  if (Array.isArray(valor)) return valor.map(comMarca) as T;
  if (valor && typeof valor === "object") {
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, comMarca(v)])) as T;
  }
  return valor;
}
