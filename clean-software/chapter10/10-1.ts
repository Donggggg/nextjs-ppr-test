interface Point {
  x: number;
  y: number;
}

interface Shape {
  itsType: 'square' | 'circle';
}

class Circle implements Shape {
  itsType = 'circle' as const;
  itsTopLeft: Point;
  itsSide: number;
  Draw = () => {
    console.log(this.itsType);
  };
}

class Square implements Shape {
  itsType = 'square' as const;
  itsTopLeft: Point;
  itsSide: number;
  Draw = () => {
    console.log(this.itsType);
  };
}
