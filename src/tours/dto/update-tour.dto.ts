import { IsOptional, IsString, IsNotEmpty, IsNumberString, IsDateString } from 'class-validator';

export class UpdateTourDto {
  @IsOptional() @IsString() @IsNotEmpty()
  nombre?: string;

  @IsOptional() @IsString() @IsNotEmpty()
  destino?: string;

  @IsOptional() @IsString() @IsNotEmpty()
  descripcion?: string;

  @IsOptional() @IsNumberString()
  precio?: string;

  @IsOptional() @IsDateString()
  fecha_inicio?: string;
}
