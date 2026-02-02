import { Student } from "./student";

export interface CreateStudentDTO {
  name: string;
  email: string;
  course: string;
  year: number;
}

export class StudentRepository {
  private students: Map<number, Student> = new Map();
  private nextId = 1;

  create(data: CreateStudentDTO): Student {
    const id = this.nextId++;
    const student = new Student(id, data.name, data.email, data.course, data.year);
    this.students.set(id, student);
    return student;
  }

  findById(id: number): Student | undefined {
    return this.students.get(id);
  }

  findAll(): Student[] {
    return Array.from(this.students.values());
  }

  update(id: number, data: Partial<CreateStudentDTO>): Student | undefined {
    const existing = this.students.get(id);
    if (!existing) return undefined;
    if (data.name !== undefined) existing.name = data.name;
    if (data.email !== undefined) existing.email = data.email;
    if (data.course !== undefined) existing.course = data.course;
    if (data.year !== undefined) existing.year = data.year;
    this.students.set(id, existing);
    return existing;
  }

  delete(id: number): boolean {
    return this.students.delete(id);
  }
}
