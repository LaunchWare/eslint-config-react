import { useState } from "react"

export const HookInCondition = ({ editable }) => {
  if (editable) {
    useState("")
  }

  return <p>Hello</p>
}
