import { z } from "zod";

const clean = (value) => value.replace(/[<>]/g, "");

const studentSchema = z.object({
  name: z.coerce
    .string()
    .trim()
    .min(4, "must be at least 4 characters long")
    .max(20, "must be at most 20 characters long")
    .regex(/^[a-zA-Z]+$/, "Invalid Input")
    .transform(clean),
  email: z.coerce
    .string()
    .trim()
    .toLowerCase()
    .email("Invalid Email")
    .transform(clean),
  age: z.coerce
    .number({ error: "Age must be a number" })
    .int("Age must be a whole number")
    .min(16, "Minimum age is 16")
    .max(60, "Maximum age is 60"),
  course: z.enum(["MERN", "MEAN", "PYTHON", "JAVA"], {
    error: "Select a course",
  }),
});

export default studentSchema;