/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dtos/login.dtos';

@Injectable()
export class AuthService {
  private client: ClientProxy;

  constructor(private readonly jwtService: JwtService) {
    this.client = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: { host: 'localhost', port: 3001 },
    });
  }

  async login(loginDto: LoginDto) {
    const user = await this.client
      .send({ cmd: 'validate_user' }, loginDto)
      .toPromise();
    if (!user) {
      throw new Error('Invalid credentials');
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
