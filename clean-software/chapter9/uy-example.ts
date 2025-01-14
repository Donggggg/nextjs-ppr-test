// Client Layer(Directory or Package)
class Client2 {
  constructor(collection: Collection) {
    this.name = collection.userName();
  }
}

interface Collection {
  userName(): string;
}

// Server  Layer(Directory)
class Server2 implements Collection {
  userName() {
    return '홍길동';
  }
}

class Server3 implements Collection {
  userName() {
    return 'Gil-Dong Hong';
  }
}
