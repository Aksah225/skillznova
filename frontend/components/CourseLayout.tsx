import CourseSidebar from "./CourseSidebar"

export default function CourseLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (

    <div className="flex">

      <CourseSidebar />

      <div className="flex-1 p-8">

        {children}

      </div>

    </div>

  )

}