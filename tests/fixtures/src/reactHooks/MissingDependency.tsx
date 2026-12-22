import { useEffect } from "react"

export const MissingDependency = ({ title }) => {
  useEffect(() => {
    document.title = title
  }, [])

  return <p>{title}</p>
}
