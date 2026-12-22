export const formatName = (name) => name.trim()

export const ComponentWithHelper = ({ name }) => <p>{formatName(name)}</p>
