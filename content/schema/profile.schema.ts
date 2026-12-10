import { z } from "zod";

export const linkSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
  platform: z.enum([
    "linkedin",
    "artstation",
    "behance",
    "sketchfab",
    "github",
    "instagram",
    "dribbble",
    "x",
    "youtube",
    "website",
    "email",
    "other",
  ]),
});

export const experienceItemSchema = z.object({
  role: z.string().min(1),
  company: z.string().min(1),
  location: z.string().optional(),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  current: z.boolean().default(false),
  highlights: z.array(z.string()).default([]),
});

export const educationItemSchema = z.object({
  institution: z.string().min(1),
  program: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  current: z.boolean().default(false),
  url: z.string().url().optional(),
  skills: z.array(z.string()).default([]),
});

export const skillItemSchema = z.object({
  name: z.string().min(1),
  nameEn: z.string().min(1),
  nameAz: z.string().min(1),
  category: z.enum(["3d", "animation", "graphics", "design", "software", "other"]),
  endorsements: z.number().int().nonnegative().optional(),
});

export const projectItemSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  year: z.string().min(1),
  summary: z.string().min(1),
  tools: z.array(z.string()).default([]),
  modelUrl: z.string().optional(),
  imageUrl: z.string().optional(),
  externalUrl: z.string().url().optional(),
  verified: z.boolean(),
});

export const certificationItemSchema = z.object({
  title: z.string().min(1),
  issuer: z.string().min(1),
  issueDate: z.string().optional(),
  url: z.string().url().optional(),
});

export const languageItemSchema = z.object({
  language: z.string().min(1),
  proficiency: z.string().min(1),
});

export const testimonialItemSchema = z.object({
  author: z.string().min(1),
  role: z.string().min(1),
  quote: z.string().min(1),
  sourceUrl: z.string().url().optional(),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  headline: z.string().min(1),
  location: z.string().min(1),
  summary: z.string().min(1),
  experience: z.array(experienceItemSchema),
  education: z.array(educationItemSchema),
  skills: z.array(skillItemSchema),
  projects: z.array(projectItemSchema),
  certifications: z.array(certificationItemSchema),
  languages: z.array(languageItemSchema),
  links: z.array(linkSchema),
  achievements: z.array(z.string()),
  testimonials: z.array(testimonialItemSchema),
  meta: z.object({
    sourceRetrievedAt: z.string().min(1),
    followersCount: z.number().int().nonnegative().optional(),
    connectionsLabel: z.string().optional(),
  }),
});

export type Profile = z.infer<typeof profileSchema>;
