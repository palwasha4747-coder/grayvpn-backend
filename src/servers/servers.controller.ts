import { Body, Controller, Get, Post } from '@nestjs/common';

import { ServersService } from './servers.service';
import { CreateServerDto } from './dto/create-server.dto/create-server.dto';

@Controller('servers')
export class ServersController {
  constructor(
    private readonly serversService: ServersService,
  ) {}

  // Server add karna
  @Post()
  async create(@Body() createServerDto: CreateServerDto) {
    return this.serversService.create(createServerDto);
  }

  // Saare servers lana
  @Get()
  async findAll() {
    return this.serversService.findAll();
  }
}