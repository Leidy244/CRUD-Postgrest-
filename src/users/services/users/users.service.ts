// Injectable permite que esta clase sea inyectada como dependencia
// NotFoundException se usa para lanzar errores 404
import { Injectable, NotFoundException } from '@nestjs/common';

// InjectRepository permite inyectar un repositorio de TypeORM
import { InjectRepository } from '@nestjs/typeorm';

// Repository es la clase que maneja operaciones con la base de datos
import { Repository } from 'typeorm';

// Importa la entidad User que representa la tabla en la base de datos
import { User } from 'src/users/entities/user.entity';

// Importa los DTOs para crear y actualizar usuarios
// CreateUserDto y UpdateUserDto estructuran y validan los datos de creación y ediciòn
import { CreateUserDto, UpdateUserDto } from 'src/users/dtos/user.dto';

@Injectable()
export class UsersService {

  // Arreglo para almacenar usuarios en memoria
  users: User[] = [];

  // Inyección del repositorio User y conexiòn con bd
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // OBTENER TODOS LOS USUARIOS
  async findAll() {
    this.users = await this.userRepo.find();
    // Retorna la lista de usuarios
    return this.users;
  }

  // ELIMINAR USUARIO POR ID
  async remove(id: number) {
    // Busca un usuario por su id
    const user = await this.userRepo.findOneBy({ id });
    // Si el usuario no existe, lanza un error 404
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }
    // Elimina el usuario encontrado de la base de datos
    return this.userRepo.remove(user);
  }

  // CREAR USUARIO
  async create(data: CreateUserDto) {
    // Crea una instancia del usuario usando los datos del DTO
    const user = this.userRepo.create(data);
    // Retorna el usuario ya con su id generado
    return this.userRepo.save(user);
  }

  // ACTUALIZAR USUARIO
  async update(id: number, data: UpdateUserDto) {
    // Busca el usuario que se quiere actualizar
    const user = await this.userRepo.findOneBy({ id });
    // Si no existe, lanza error 404
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    // Combina los datos actuales del usuario con los nuevos datos y solo se actualizan los campos enviados
    const updatedUser = Object.assign(user, data);

    // Guarda los cambios en la base de datos
    return this.userRepo.save(updatedUser);
  }
}
