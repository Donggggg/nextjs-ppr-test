// policy layer
class Policy {
  mechanism: PolicyService;

  constructor(m: PolicyService) {
    this.mechanism = m;
  }
}

interface PolicyService {}

// mechanism layer

class Mechanism {
  utility: MechanismService;

  constructor(u: MechanismService) {
    this.utility = u;
  }
}

interface MechanismService {}

// utility layer

class Utility implements MechanismService {
  constructor() {}
}
