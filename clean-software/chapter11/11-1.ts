class Policy {
  mechanism: Mechanism;

  constructor(m: Mechanism) {
    this.mechanism = m;
  }
}

class Mechanism {
  utility: Utility;

  constructor(u: Utility) {
    this.utility = u;
  }
}

class Utility {
  constructor() {}
}
