import { Controller, Post, Get, Body } from '@nestjs/common';
import { VpnService } from './vpn.service';

@Controller('vpn')
export class VpnController {
  constructor(
    private readonly vpnService: VpnService,
  ) {}

  @Post('connect')
  connectVPN() {
    return this.vpnService.connect();
  }

  @Post('disconnect')
  disconnectVPN() {
    return this.vpnService.disconnect();
  }

  @Get('status')
  getStatus() {
    return this.vpnService.status();
  }

  @Get('statistics')
  getStatistics() {
    return this.vpnService.statistics();
  }

  @Post('server')
  setServer(@Body() server: any) {
    console.log('SERVER RECEIVED:', server);

    return this.vpnService.setServer(server);
  }
}