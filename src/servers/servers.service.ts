import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Server } from './entities/server/server';
import { CreateServerDto } from './dto/create-server.dto/create-server.dto';

@Injectable()
export class ServersService {
  constructor(
    @InjectRepository(Server)
    private serversRepository: Repository<Server>,
  ) {}

  // Server add karna
  async create(createServerDto: CreateServerDto): Promise<Server> {
    const server = this.serversRepository.create(createServerDto);
    return await this.serversRepository.save(server);
  }

  // Saare servers lene ke liye
  async findAll(): Promise<Server[]> {
    return await this.serversRepository.find();
  }
}