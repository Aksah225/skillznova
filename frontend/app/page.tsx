"use client";

import Link from "next/link";
import { internships } from "@/data/internships";
import Hero from "../components/Hero";

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Internship Highlight */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold mb-6">Popular Internships</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {internships.slice(0, 3).map((internship) => (
            <div key={internship.id} className="border p-6 rounded-lg">
              <h3 className="font-bold">{internship.title}</h3>
              <p>{internship.duration}</p>
              <Link
                href={`/internships/${internship.slug}`}
                className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Apply
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Courses Highlight */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-6">Start Learning</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div key="1" className="border p-6 rounded-lg">HTML Course</div>
            <div key="2" className="border p-6 rounded-lg">CSS Course</div>
            <div key="3" className="border p-6 rounded-lg">JavaScript Course</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <h2 className="text-2xl font-semibold">Start your career journey today</h2>
      </section>
    </main>
  );
}