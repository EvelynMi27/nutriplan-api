export class ConsultorioResponseDto {
  id: number;
  nombre: string;
  ubicacion: string | null;
  telefono: string | null;
  horarioAper: Date | null;
  horarioCie: Date | null;
}
