type Props<T> = { items: T[]; label: (item: T) => string }

export const Syntax = <T,>({ items, label }: Props<T>) => <p>{items.map(label).join(", ")}</p>
