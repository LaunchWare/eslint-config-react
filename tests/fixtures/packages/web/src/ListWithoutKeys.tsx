import { greeting } from "./greeting"

export const ListWithoutKeys = () => (
  <ul>
    {[greeting].map((item) => (
      <li>{item}</li>
    ))}
  </ul>
)
