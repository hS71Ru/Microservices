import { Injectable } from '@nestjs/common';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
import { CreateUserDto } from './dtos/user.dtos';

@Injectable()
export class UsersService {
  private client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: { host: 'localhost', port: 3001 },
    });
  }

  create(createUserDto: CreateUserDto) {
    return this.client.send({ cmd: 'create_user' }, createUserDto);
  }

  findAll() {
    return this.client.send({ cmd: 'find_all_users' }, {});
  }
}
