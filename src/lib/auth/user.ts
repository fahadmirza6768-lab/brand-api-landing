export function getFirstName(value?: string | null) {
  const name = value?.split("@")[0].split(/[.\s_-]/)[0]

  if (!name) return "Account"

  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
}
