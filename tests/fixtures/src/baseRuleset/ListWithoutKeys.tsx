export const ListWithoutKeys = ({ names }) => (
  <ul>
    {names.map((name) => (
      <li>{name}</li>
    ))}
  </ul>
)
