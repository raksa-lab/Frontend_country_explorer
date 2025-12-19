// Lightweight className utility to avoid adding external deps in this project
export function cn(...inputs: Array<string | number | false | null | undefined | Record<string, any> | Array<any>>): string {
  const classes: string[] = []

  const add = (value: any) => {
    if (!value) return
    if (typeof value === 'string' || typeof value === 'number') {
      classes.push(String(value))
      return
    }
    if (Array.isArray(value)) {
      value.forEach(add)
      return
    }
    if (typeof value === 'object') {
      Object.keys(value).forEach((key) => {
        if ((value as any)[key]) classes.push(key)
      })
    }
  }

  inputs.forEach(add)
  return classes.join(' ')
}
