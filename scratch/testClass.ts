/**
 * This is a test class
 */
export class TestClass extends BaseClass {
  constructor(public name: string) {
    super();
  }

  /**
   * This is a test method
   */
  public testMethod(arg: string): number {
    console.log(this.name, arg);
    return 42;
  }
}

export function standalone() {
  return "hello";
}
