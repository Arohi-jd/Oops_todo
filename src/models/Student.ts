export class Student {
  private _id: number;
  private _name: string;
  private _email: string;
  private _course: string;
  private _year: number;

  constructor(id: number, name: string, email: string, course: string, year: number) {
    this._id = id;
    this._name = name;
    this._email = email;
    this._course = course;
    this._year = year;
  }

  get id(): number {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  set name(v: string) {
    this._name = v;
  }

  get email(): string {
    return this._email;
  }

  set email(v: string) {
    this._email = v;
  }

  get course(): string {
    return this._course;
  }

  set course(v: string) {
    this._course = v;
  }

  get year(): number {
    return this._year;
  }

  set year(v: number) {
    this._year = v;
  }
}
