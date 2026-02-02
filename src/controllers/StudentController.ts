import { Request, Response } from "express";
import { StudentRepository } from "../models/studentRepository";
import { StudentService } from "../models/studentService";

const repo = new StudentRepository();
const service = new StudentService(repo);

export const createStudent = (req: Request, res: Response) => {
  const { name, email, course, year } = req.body;
  if (!name || !email || !course || typeof year !== "number") {
    return res.status(400).json({ error: "Missing or invalid fields" });
  }
  const student = service.createStudent({ name, email, course, year });
  return res.status(201).json(student);
};

export const getAllStudents = (req: Request, res: Response) => {
  const students = service.getAllStudents();
  return res.json(students);
};

export const getStudentById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const student = service.getStudentById(id);
  if (!student) return res.status(404).json({ error: "Not found" });
  return res.json(student);
};

export const updateStudent = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const { name, email, course, year } = req.body;
  const updated = service.updateStudent(id, { name, email, course, year });
  if (!updated) return res.status(404).json({ error: "Not found" });
  return res.json(updated);
};

export const deleteStudent = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const ok = service.deleteStudent(id);
  if (!ok) return res.status(404).json({ error: "Not found" });
  return res.status(204).send();
};
