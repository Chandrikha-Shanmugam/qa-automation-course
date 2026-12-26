class LoginPage {
  readonly path: string;
  private attempts = 0;

  constructor(path: string) {
    this.path = path;
  }

  attempt(): string {
    this.attempts++;
    return `${this.path}: attempt ${this.attempts}`;
  }
}

const page = new LoginPage("/auth/login");
console.log(page.attempt());
console.log(page.attempt());
