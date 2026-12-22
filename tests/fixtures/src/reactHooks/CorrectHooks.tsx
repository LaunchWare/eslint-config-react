import { useEffect } from "react"

export const CorrectHooks = ({ title }) => {
  useEffect(() => {
    document.title = title
  }, [title])

  return <p>{title}</p>
}
