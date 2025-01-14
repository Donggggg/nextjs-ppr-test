interface ClientInterface {
  request: () => void;
}

class Client {
  server: ClientInterface;

  constructor(server: ClientInterface) {
    this.server = new Server();
  }
}

class Server implements ClientInterface {
  request = () => {
    console.log('request');
  };
}

class Server2 implements ClientInterface {
  request = () => {
    console.log('request2');
  };
}

const server = new Server();
const client = new Client(server);
client.server.request();

const server2 = new Server2();
const client2 = new Client(server2);
client.server.request();
