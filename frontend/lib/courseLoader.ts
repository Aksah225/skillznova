import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"

const basePath = path.join(process.cwd(), "content")

// Optional alias map (you can add more if needed)
const aliasMap: Record<string, string> = {
  introduction: "intro",
  intro: "intro",
  tags: "tags",
}

export async function getCourse(slug: string[]) {
  // Apply alias if exists
  const course = slug[0]
  let topic = slug[1]

  if (aliasMap[topic]) {
    topic = aliasMap[topic]
  }

  // Build file paths
  const filePathMdx = path.join(basePath, course, topic + ".mdx")
  const filePathMd = path.join(basePath, course, topic + ".md")

  let filePath: string

  if (fs.existsSync(filePathMdx)) {
    filePath = filePathMdx
  } else if (fs.existsSync(filePathMd)) {
    filePath = filePathMd
  } else {
    throw new Error(`Lesson not found: ${slug.join("/")}`)
  }

  const file = fs.readFileSync(filePath, "utf8")
  const { content, data } = matter(file)

  const processed = await remark().use(html).process(content)

  return {
    title: data.title || topic,
    video: data.video || null,
    content: processed.toString(),
  }
}