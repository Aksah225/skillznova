import Link from "next/link"
import { internships } from "../../features/internships/data"

export default function InternshipsPage() {

  return (

    <div className="max-w-7xl mx-auto px-4 py-16">

      <h1 className="text-3xl font-bold mb-8">

        Internships

      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {internships.map((item) => (

          <Link
            key={item.slug}
            href={`/internships/${item.slug}`}
            className="border p-6 rounded-lg block"
          >

            <h2 className="text-xl font-semibold">
              {item.title}
            </h2>

            <p className="mt-2 text-gray-600">
              {item.duration}
            </p>

          </Link>

        ))}

      </div>

    </div>

  )

}