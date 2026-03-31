import { internships } from "../../../features/internships/data"

type Props = {
  params: {
    slug: string
  }
}

export default function InternshipDetails({ params }: Props) {

  const internship = internships.find(
    item => item.slug === params.slug
  )

  if (!internship) {
    return <div>Not found</div>
  }

  return (

    <div className="max-w-4xl mx-auto px-4 py-16">

      <h1 className="text-3xl font-bold">

        {internship.title}

      </h1>

      <p className="mt-4 text-gray-600">

        Duration: {internship.duration}

      </p>

      <p className="mt-6">

        {internship.description}

      </p>

    </div>

  )

}