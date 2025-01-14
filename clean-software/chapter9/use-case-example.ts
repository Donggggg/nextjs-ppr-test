// UseCase Layer
class Title {
  constructor(private userCase: UpdatedTitleUserCase) {}

  getValue() {
    return 'title';
  }

  update(title: string) {
    // 서버 통신으로 데이터 갱신
    this.userCase.execute(title);
  }
}

interface UpdatedTitleUserCase {
  execute(title: string): void;
}

export default Title;
export type { UpdatedTitleUserCase };

//////////////////
//////////////////
//////////////////

class TitleComponent implements UpdatedTitleUserCase {
  private title: Title;

  constructor() {
    this.title = new Title(this);
  }

  render() {
    return `
      <div>
        <h1>${this.title.getValue()}</h1>
        <input type="text" value="${this.title.getValue()}" />
        <button onClick="this.onClickUpdateTitle">갱신</button>
      </div>
    `;
  }

  update(title: string) {
    // 돔 제목 업데이트
  }

  onClickUpdateTitle() {
    // 입력된 제목 돔에서 가져옴
    // 어딘가 작업 요청
    this.title.update('제목바꿔');
  }

  execute(title: string) {
    // 뭔가 기타 작업
    this.update(title);
  }
}

// Modla

class ModalComponent implements UpdatedTitleUserCase {
  private title: Title;

  constructor() {
    this.title = new Title(this);
  }

  render() {
    return `
      <div>
        <h1>${this.title.getValue()}</h1>
        <input type="text" value="${this.title.getValue()}" />
        <button onClick="this.onClickUpdateTitle">갱신</button>
      </div>
    `;
  }

  update(title: string) {
    // 돔 제목 업데이트
  }

  onClickUpdateTitle() {
    // 입력된 제목 돔에서 가져옴
    // 어딘가 작업 요청
    this.title.update('제목바꿔');
  }

  execute(title: string) {
    // 뭔가 기타 작업
    this.update(title);
  }
}
