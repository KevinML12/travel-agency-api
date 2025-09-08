import { IsNotEmpty, IsString, IsNumberString, IsDateString } from 'class-validator';

export class CreateTourDto {
  @IsString() @IsNotEmpty()
  nombre: string;

  @IsString() @IsNotEmpty()
  destino: string;

  @IsString() @IsNotEmpty()
  descripcion: string;

  @IsNumberString()
  precio: string;

  @IsDateString()
  fecha_inicio: string; // ISO
}
