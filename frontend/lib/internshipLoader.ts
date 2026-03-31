import { internships } from "@/data/internships";

export async function getInternships() {
  return internships;
}

export async function getInternship(slug: string) {
  const internship = internships.find((i) => i.slug === slug);
  if (!internship) throw new Error("Internship not found");
  return internship;
}