import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

  private users: any[] = [
    {
      "id": 1,
      "name": "Ashish Kumar",
      "email": "ashish@gmail.com",
      "password": "$2a$12$OeXMR47xlH5r/ledoPJaUegpvICUkHbuRxd5x9RygE/HgGErtFyxS",
      "role": "admin",
      "token": "test-1"
    },
  ];

  constructor(private jwtService: JwtService) {}

  async register(body: any) {
    const hashedPassword = await bcrypt.hash(body.password, 10);

    const user = {
      id: Date.now(),
      email: body.email,
      password: hashedPassword,
    };

    this.users.push(user);

    return { message: 'User registered successfully' };
  }

  async login(body: any) {
    const user = this.users.find(u => u.email === body.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(body.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwtService.sign({
      userId: user.id,
      email: user.email,
    });

    return {
      message: 'Login successful',
      access_token: token,
    };
  }
}
