type User = { name: string }

interface Named<T extends User> {
  value: T
}

export const nameOf = <T extends User>(named: Named<T>): string => named.value.name
