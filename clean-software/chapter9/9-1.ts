class Client {
  server: Server;

  constructor() {
    this.server = new Server();
  }
}

class Server {
  request = () => {
    console.log('request');
  };
}
