import { z } from "zod";

export const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const signInSchema = signUpSchema;

export const recordSchema = z.object({
  title: z.string().min(1),
  type: z.enum(["LAB", "PRESCRIPTION", "VISIT", "OTHER"]),
  dateOfRecord: z.string(),
  notes: z.string().optional(),
});

export const recordFilterSchema = z.object({
  type: z.enum(["LAB", "PRESCRIPTION", "VISIT", "OTHER"]).optional(),
  from: z.string().optional(),
  to: z.string().optional(),
});

export const conditionSchema = z.object({
  name: z.string().min(1),
  sinceDate: z.string().optional(),
});

export const medicationSchema = z.object({
  name: z.string().min(1),
  dose: z.string().optional(),
  frequency: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const allergySchema = z.object({
  label: z.string().min(1),
});

export const vitalSchema = z.object({
  type: z.enum(["BP", "WEIGHT", "GLUCOSE", "SPO2", "HR"]),
  valueText: z.string().min(1),
  measuredAt: z.string(),
});
