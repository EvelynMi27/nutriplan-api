// Resumen de entidades relacionadas (usuario, nutriólogo, tipo, alimento, consultorio).
// Es una lista blanca: lo que no esté aquí (password, auditoría, etc.) nunca sale en la API.
const CAMPOS_PUBLICOS = ['id', 'nombre', 'apellido', 'correo', 'cedula', 'especialidad'] as const;

export type ResumenDto = Partial<Record<(typeof CAMPOS_PUBLICOS)[number], unknown>>;

export function toResumen(entidad?: object | null): ResumenDto | undefined {
  if (!entidad) return undefined;
  const origen = entidad as Record<string, unknown>;
  return Object.fromEntries(
    CAMPOS_PUBLICOS.filter((c) => origen[c] !== undefined).map((c) => [c, origen[c]]),
  );
}
