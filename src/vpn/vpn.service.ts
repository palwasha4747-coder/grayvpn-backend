import { Injectable } from '@nestjs/common';

@Injectable()
export class VpnService {
  private connected = false;

  private seconds = 0;
  private timer = '00:00:00';
  private timerInterval: any = null;

  private download = '0.0 Mbps';
  private upload = '0.0 Mbps';

  // Statistics
  private totalDownload = 0; // MB
  private totalUpload = 0; // MB
  private totalSessions = 0;
  private serversUsed = new Set<number>();

  private currentServer = {
    id: 1,
    name: 'Pakistan Server',
    country: 'Pakistan',
    city: 'Karachi',
    ping: '25 ms',
    flag: 'PK',
    status: 'online',
    load: 27,
  };

  private protocol = 'WireGuard';

  private encryption = 'AES-256';

  private killSwitch = true;

  private dns = 'Private DNS';

  connect() {
    if (!this.connected) {
      this.connected = true;

      // New session
      this.totalSessions++;

      // Record selected server
      this.serversUsed.add(this.currentServer.id);
    }

    if (this.timerInterval === null) {
      this.timerInterval = setInterval(() => {
        this.seconds++;

        const hours = Math.floor(this.seconds / 3600);

        const minutes = Math.floor((this.seconds % 3600) / 60);

        const seconds = this.seconds % 60;

        this.timer =
          String(hours).padStart(2, '0') +
          ':' +
          String(minutes).padStart(2, '0') +
          ':' +
          String(seconds).padStart(2, '0');

        // Live download speed
        const downloadSpeed = Math.random() * 100 + 20;

        // Live upload speed
        const uploadSpeed = Math.random() * 50 + 10;

        this.download = downloadSpeed.toFixed(1) + ' Mbps';

        this.upload = uploadSpeed.toFixed(1) + ' Mbps';

        // Approximate data usage per second
        // 1 Mbps = 0.125 MB/s
        this.totalDownload += downloadSpeed * 0.125;

        this.totalUpload += uploadSpeed * 0.125;
      }, 1000);
    }

    return this.status();
  }

  disconnect() {
    this.connected = false;

    if (this.timerInterval) {
      clearInterval(this.timerInterval);

      this.timerInterval = null;
    }

    this.seconds = 0;

    this.timer = '00:00:00';

    this.download = '0.0 Mbps';

    this.upload = '0.0 Mbps';

    return this.status();
  }

  setServer(server: any) {
    this.currentServer = server;

    // Record server if it is used
    if (server?.id) {
      this.serversUsed.add(Number(server.id));
    }

    return {
      message: 'Server Updated',
      currentServer: this.currentServer,
    };
  }

  status() {
    return {
      connected: this.connected,

      timer: this.timer,

      download: this.download,

      upload: this.upload,

      currentServer: this.currentServer,

      protocol: this.protocol,

      encryption: this.encryption,

      killSwitch: this.killSwitch,

      dns: this.dns,
    };
  }

  statistics() {
    const totalData = this.totalDownload + this.totalUpload;

    return {
      connectedTime: this.timer,

      dataUsed: totalData.toFixed(1) + ' MB',

      download: this.download,

      upload: this.upload,

      sessions: this.totalSessions,

      serversUsed: this.serversUsed.size,

      totalDownload: this.totalDownload.toFixed(1) + ' MB',

      totalUpload: this.totalUpload.toFixed(1) + ' MB',
    };
  }
}