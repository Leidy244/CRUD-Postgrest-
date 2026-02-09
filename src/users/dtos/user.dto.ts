// IsString: valida que el valor sea un string y IsNotEmpty: valida que el campo no esté vacío
import { IsString, IsNotEmpty } from 'class-validator';

// ApiProperty permite que Swagger muestre este campo en la documentación
import { ApiProperty } from '@nestjs/swagger';

// PartialType permite crear un DTO a partir de otro marcando todas sus propiedades como opcionales
import { PartialType } from '@nestjs/mapped-types';

// DTO PARA CREAR USUARIO
export class CreateUserDto {
  // Valida que el nombre sea texto
  @IsString()
  // Valida que el nombre no esté vacío
  @IsNotEmpty()
  // Hace visible este campo en Swagger
  @ApiProperty()
  // readonly evita que el valor se modifique después de ser creado
  readonly name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  readonly lastname: string;
}

// DTO PARA ACTUALIZAR USUARIO
// PartialType convierte todas las propiedades de CreateUserDto 
// en opcionales, permitiendo actualizaciones parciales
export class UpdateUserDto extends PartialType(CreateUserDto) {}