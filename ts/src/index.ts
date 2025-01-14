interface IProps {
    a: string;
}

const fun1 = (prop: IProps) => {
    console.log('hello');
}


class CProp {
    a:string;
    constructor() {
        this.a = '';
    }
}

export  {IProps, CProp};