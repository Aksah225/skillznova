import Link from "next/link"

export default function CourseSidebar() {

  return (

    <div className="w-64 bg-gray-100 min-h-screen p-4">

      <h2 className="font-bold mb-4">
        HTML Course
      </h2>

      <div className="flex flex-col gap-2">

        <Link href="/courses/html/intro">
          Introduction
        </Link>

        <Link href="/courses/html/tags">
          HTML Tags
        </Link>

      </div>


      <h2 className="font-bold mt-6 mb-4">
        CSS Course
      </h2>

      <div className="flex flex-col gap-2">

        <Link href="/courses/css/intro">
          Introduction
        </Link>

      </div>

    </div>

  )

}