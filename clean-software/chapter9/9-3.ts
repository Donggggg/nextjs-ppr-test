interface Policy {
  policyFunc: () => void;
  serviceFun: () => void;
}

class Policy {
  policyFunc = () => {
    console.log('parent policy');
  };
  serviceFunc = () => {
    return;
  };
}

class Implementaion extends Policy {
  serviceFunc = () => {
    console.log('service');
  };
}
