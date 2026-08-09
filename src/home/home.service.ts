import { Injectable } from '@nestjs/common';

@Injectable()
export class HomeService {
  getHomeData() {
    return {
      connected: false,

      currentIp: '185.142.76.20',

      currentServer: {
        name: 'Pakistan',
        city: 'Karachi',
        ping: '25 ms',
        flag: '🇵🇰',
      },

      timer: '00:00:00',

      download: '0.0 Mbps',

      upload: '0.0 Mbps',

      protocol: 'WireGuard',

      encryption: 'AES-256',

      killSwitch: true,

      dns: 'Private DNS',
    };
  }
}