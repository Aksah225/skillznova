import fs from "fs"
import path from "path"

export function getCourseSidebar(course:string){

  const filePath = path.join(
    process.cwd(),
    "content/courses",
    course,
    "_index.json"
  )

  const file = fs.readFileSync(filePath,"utf8")

  return JSON.parse(file)
}