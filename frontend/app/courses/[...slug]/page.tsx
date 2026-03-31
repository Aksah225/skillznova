// app/courses/[...slug]/page.tsx
import Link from "next/link"

// Example sidebar data (replace with your dynamic data if needed)
const sidebar = [
  { slug: "lesson-1", title: "Introduction" },
  { slug: "lesson-2", title: "Setup Environment" },
  { slug: "lesson-3", title: "Basic Concepts" },
  { slug: "lesson-4", title: "Advanced Topics" },
]

// Example content data (replace with your fetch logic)
const lessonContents: Record<string, string> = {
  "lesson-1": "<p>Welcome to the Introduction lesson!</p>",
  "lesson-2": "<p>Here's how to set up your environment.</p>",
  "lesson-3": "<p>Learn the basic concepts here.</p>",
  "lesson-4": "<p>Advanced topics are covered in this lesson.</p>",
}

export default function CoursePage({ params }: { params: { slug: string[] } }) {
  // Catch-all slug: [course, lesson]
  const course = params.slug[0] || "course"
  const lessonSlug = params.slug[1] || sidebar[0].slug

  // Current lesson index
  const currentIndex = sidebar.findIndex((item) => item.slug === lessonSlug)

  // Safely get previous and next lessons
  const prevLesson = currentIndex > 0 ? sidebar[currentIndex - 1] : null
  const nextLesson =
    currentIndex < sidebar.length - 1 ? sidebar[currentIndex + 1] : null

  // Get content for current lesson
  const content = lessonContents[lessonSlug] || "<p>Content not found.</p>"

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 border-r p-5 bg-gray-50">
        <h2 className="text-xl font-bold mb-5">{course.toUpperCase()}</h2>
        <ul>
          {sidebar.map((item) => {
            const active = item.slug === lessonSlug
            return (
              <li key={item.slug} className="mb-3">
                <Link
                  href={`/courses/${course}/${item.slug}`}
                  className={
                    active
                      ? "font-semibold text-green-600"
                      : "text-gray-700 hover:text-green-500"
                  }
                >
                  {item.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Main content */}
      <div className="flex-1 p-10 max-w-3xl">
        <div
          className="prose prose-lg mb-10"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        {/* Navigation buttons */}
        <div className="flex justify-between">
          {prevLesson && (
            <Link
              href={`/courses/${course}/${prevLesson.slug}`}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              ← {prevLesson.title}
            </Link>
          )}
          <div></div>
          {nextLesson && (
            <Link
              href={`/courses/${course}/${nextLesson.slug}`}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              {nextLesson.title} →
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}