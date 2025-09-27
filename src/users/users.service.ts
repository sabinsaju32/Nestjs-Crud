import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
private users = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'admin',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'user',
  },
  {
    id: 3,
    name: 'Charlie Davis',
    email: 'charlie@example.com',
    role: 'moderator',
  },
  {
    id: 4,
    name: 'Diana Prince',
    email: 'diana@example.com',
    role: 'user',
  },
];

fiindAll(role?:'user'|'moderator'){
    if(role)
    {
        return this.users.filter(user=>user.role===role)
    }
    return this.users;
}

findOne(id:number)
{
    const user=this.users.find(users=>users.id===id);
    return user;
}
create(user: CreateUserDto) {
  const name = user.name?.trim();
  const email = user.email?.trim().toLowerCase();
  const role = (user as any).role ?? 'user';

  if (!name || !email) {
    throw new BadRequestException('name and email are required');
  }

  // Prevent duplicate emails
  const exists = this.users.some(u => u.email.toLowerCase() === email);
  if (exists) {
    throw new ConflictException('Email already exists');
  }

  const nextId = this.users.length
    ? Math.max(...this.users.map(u => u.id)) + 1
    : 1;

  const newUser = { id: nextId, name, email, role };
  this.users.push(newUser);
  return newUser;
}

}