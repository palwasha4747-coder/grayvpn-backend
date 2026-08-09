import { Injectable } from '@nestjs/common';

@Injectable()
export class VpnService {

  private connected = false;

  private seconds = 0;

  private timer = "00:00:00";

  private timerInterval: any = null;

  private download = "0.0 Mbps";

  private upload = "0.0 Mbps";
private currentServer = {
  id: 1,
  name: "Pakistan Server",
  country: "Pakistan",
  city: "Karachi",
  ping: "25 ms",
  flag: "PK",
  status: "online",
  load: 27,
};

  private protocol = "WireGuard";

  private encryption = "AES-256";

  private killSwitch = true;

  private dns = "Private DNS";



  connect() {

    this.connected = true;

    if (this.timerInterval === null) {

      this.timerInterval = setInterval(() => {

        this.seconds++;

        const hours = Math.floor(this.seconds / 3600);

        const minutes = Math.floor((this.seconds % 3600) / 60);

        const seconds = this.seconds % 60;

        this.timer =
          String(hours).padStart(2, "0") +
          ":" +
          String(minutes).padStart(2, "0") +
          ":" +
          String(seconds).padStart(2, "0");

        this.download =
          (Math.random() * 100 + 20).toFixed(1) +
          " Mbps";

        this.upload =
          (Math.random() * 50 + 10).toFixed(1) +
          " Mbps";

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

    this.timer = "00:00:00";

    this.download = "0.0 Mbps";

    this.upload = "0.0 Mbps";

    return this.status();

  }
setServer(server: any) {

  this.currentServer = server;

  return {
    message: "Server Updated",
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

}