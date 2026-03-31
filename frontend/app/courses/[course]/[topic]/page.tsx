import { getCourse } from "@/lib/courseLoader"

type Props = {
  params: Promise<{
    course: string
    topic: string
  }>
}

export default async function LessonPage({ params }: Props) {
  const { course, topic } = await params

  // Use getCourse instead of non-existent getLessonContent
  const lesson = await getCourse([course, topic])

  return (
    <div className="p-10 max-w-3xl">

      {/* Lesson title */}
      <h1 className="text-2xl font-bold mb-4">{lesson.title}</h1>

      {/* Video if exists */}
      {lesson.video && (
        <div className="mb-6">
          <iframe
            className="w-full h-96 rounded"
            src={lesson.video}
            title={lesson.title}
            allowFullScreen
          />
        </div>
      )}

      {/* Lesson content */}
      <div
        className="prose prose-lg"
        dangerouslySetInnerHTML={{ __html: lesson.content }}
      />

    </div>
  )
}