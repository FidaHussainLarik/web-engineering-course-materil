import { useState } from 'react'

function SignupForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previousForm) => ({ ...previousForm, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!form.email.includes('@')) nextErrors.email = 'Enter a valid email'
    if (form.password.length < 8) nextErrors.password = 'At least 8 characters'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    console.log('[SignupForm Submitted]:', form)
    setForm({ name: '', email: '', password: '' })
  }

  return (
    <form className="form-stack demo-content" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label className="field-label" htmlFor="signup-name">Full name</label>
        <input id="signup-name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Alex Morgan" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'signup-name-error' : undefined} />
        {errors.name && <p className="error-message" id="signup-name-error">{errors.name}</p>}
      </div>
      <div className="form-field">
        <label className="field-label" htmlFor="signup-email">Email address</label>
        <input id="signup-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'signup-email-error' : undefined} />
        {errors.email && <p className="error-message" id="signup-email-error">{errors.email}</p>}
      </div>
      <div className="form-field">
        <label className="field-label" htmlFor="signup-password">Password</label>
        <input id="signup-password" name="password" type="password" value={form.password} onChange={handleChange} placeholder="At least 8 characters" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'signup-password-error' : undefined} />
        {errors.password && <p className="error-message" id="signup-password-error">{errors.password}</p>}
      </div>
      <button className="button button-primary form-submit" type="submit">Sign up <span aria-hidden="true">→</span></button>
    </form>
  )
}

export default SignupForm
