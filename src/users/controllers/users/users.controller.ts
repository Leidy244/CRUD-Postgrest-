// Param: obtiene parámetros de la URL
// ParseIntPipe: convierte y valida que el id sea número
import { Body,Controller,Delete, Get, Param, ParseIntPipe, Patch, Post,} from '@nestjs/common';

// ApiBody sirve para que Swagger muestre los campos del body
import { ApiBody } from '@nestjs/swagger';
//Define los datos para crear y editar un usuario
import { CreateUserDto, UpdateUserDto } from 'src/users/dtos/user.dto';
import { UsersService } from 'src/users/services/users/users.service';

@Controller('users')
export class UsersController {

    // Inyección de dependencias para NestJS crea automáticamente una instancia de UsersService
    constructor(private userService: UsersService) { }

    // OBTENER TODOS LOS USUARIOS GET
    @Get()
    getUsers() {
        return this.userService.findAll();
    }

    // ELIMINAR USUARIO POR ID DELETE
    @Delete(':id')
    deleteUser(
        // El id llega como string
        @Param('id') id: string,
    ) {
        // Se convierte a número con +
        // Se envía al servicio para eliminarlo de la base de datos
        return this.userService.remove(+id);
    }

    // CREAR USUARIO POST
    @Post()
    createUser(
        // @Body captura el cuerpo de la petición
        // createUserDto valida los datos usando class-validator
        @Body() createUserDto: CreateUserDto,
    ) {
        // Envía los datos al servicio para guardarlos en la base de datos
        return this.userService.create(createUserDto);
    }

    // ACTUALIZAR USUARIO PATCH
    @Patch(':id')
    // Le indica a Swagger qué dato usar para mostrar los campos editables
    @ApiBody({ type: UpdateUserDto })
    updateUser(
        // Obtiene el id desde la URL y lo convierte automáticamente a number y si no es número, NestJS lanza error 400
        @Param('id', ParseIntPipe) id: number,
        // UpdateUserDto permite enviar solo los campos que se quieran modificar
        @Body() updateUserDto: UpdateUserDto,
    ) {
        // Llama al servicio para actualizar el usuario en la base de datos
        return this.userService.update(id, updateUserDto);
    }
}
