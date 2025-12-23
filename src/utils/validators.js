export function validateJob(formData) {
  if (!formData.company.trim()) return 'Company is required.'
  if (!formData.role.trim()) return 'Role is required.'

  if (formData.link.trim()) {
    try {
      new URL(formData.link.trim())
    } catch {
      return 'Link must be a valid URL.'
    }
  }

  return ''
}
