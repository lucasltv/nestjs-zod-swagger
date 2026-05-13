import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto, ListUsersQueryDto, UserResponseDto } from './users.dto';

@Injectable()
export class UsersService {
  private readonly users: UserResponseDto[] = [];

  create(dto: CreateUserDto): UserResponseDto {
    const user: UserResponseDto = {
      id: crypto.randomUUID(),
      name: dto.name,
      email: dto.email,
      role: dto.role ?? 'user',
      ...(dto.age !== undefined && { age: dto.age }),
      ...(dto.address !== undefined && { address: dto.address }),
    };
    this.users.push(user);
    return user;
  }

  findAll(query: ListUsersQueryDto): UserResponseDto[] {
    let result = this.users;

    if (query.role) {
      result = result.filter((u) => u.role === query.role);
    }

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const start = (page - 1) * limit;

    return result.slice(start, start + limit);
  }

  findOne(id: string): UserResponseDto {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }
    return user;
  }
}
