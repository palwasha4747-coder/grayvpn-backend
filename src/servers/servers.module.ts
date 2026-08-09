import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ServersService } from './servers.service';
import { ServersController } from './servers.controller';
import { Server } from './entities/server/server';

@Module({
  imports: [
    TypeOrmModule.forFeature([Server]),
  ],
  providers: [ServersService],
  controllers: [ServersController],
})
export class ServersModule {}