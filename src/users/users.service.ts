import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user/user';
import { CreateUserDto } from './dto/create-user.dto/create-user.dto';
import { LoginUser } from './dto/login-user/login-user';

import { AuthService } from '../auth/auth.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,

    private authService: AuthService,
  ) {}

  // Signup
  async create(createUserDto: CreateUserDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      10,
    );

    const user = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    return await this.usersRepository.save(user);
  }

  // Login
  async login(loginUser: LoginUser) {
    const user = await this.usersRepository.findOne({
      where: { email: loginUser.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email');
    }

    const isPasswordValid = await bcrypt.compare(
      loginUser.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    const token = this.authService.generateToken(user);

    return {
      message: 'Login Successful',
      access_token: token.access_token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }
}