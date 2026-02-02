import { Student } from "./student";
import { StudentRepository, CreateStudentDTO } from "./studentRepository";

export class StudentService {
  constructor(private repo: StudentRepository) {}

  createStudent(data: CreateStudentDTO): Student {
    return this.repo.create(data);
  }

  getStudentById(id: number): Student | undefined {
    return this.repo.findById(id);
  }

  getAllStudents(): Student[] {
    return this.repo.findAll();
  }

  updateStudent(id: number, data: Partial<CreateStudentDTO>): Student | undefined {
    return this.repo.update(id, data);
  }

  deleteStudent(id: number): boolean {
    return this.repo.delete(id);
  }
}
