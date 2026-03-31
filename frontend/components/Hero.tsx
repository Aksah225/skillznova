import Link from "next/link"

export default function Hero() {
  return (

    <section className="bg-blue-50 py-20">

      <div className="max-w-7xl mx-auto px-4 text-center">

        <h1 className="text-4xl font-bold text-gray-900">
          Learn Skills with Real Internships
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Build projects, gain experience and become job ready
        </p>

        <div className="mt-6 flex justify-center gap-4">

          <Link 
            href="/internships"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Explore Internships
          </Link>

          <Link 
            href="/courses"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg"
          >
            Start Learning
          </Link>

        </div>

      </div>

    </section>

  )
}