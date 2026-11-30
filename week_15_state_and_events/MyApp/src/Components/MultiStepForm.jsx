import { useState } from 'react'

const stepLabels = ['Personal info', 'Preferences', 'Review']

function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    username: '',
    accountType: 'Student',
    domainInterest: 'Full Stack Web',
    agreeToTerms: false,
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setFormData((previousData) => ({
      ...previousData,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((previousErrors) => ({ ...previousErrors, [name]: '' }))
  }

  function validateStep(step) {
    const nextErrors = {}
    if (step === 1) {
      if (!formData.fullName.trim()) nextErrors.fullName = 'Full Name is required'
      if (!formData.email.includes('@')) nextErrors.email = 'Valid email is required'
      if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required'
    } else if (step === 2) {
      if (!formData.username.trim()) nextErrors.username = 'Username is required'
    } else if (step === 3 && !formData.agreeToTerms) {
      nextErrors.agreeToTerms = 'Must agree to terms'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleNext() {
    if (validateStep(currentStep)) setCurrentStep((step) => Math.min(step + 1, 3))
  }

  function handlePrevious() {
    setErrors({})
    setCurrentStep((step) => Math.max(step - 1, 1))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validateStep(3)) return
    console.log('[MultiStepForm Submitted]:', formData)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="success-panel demo-content" role="status">
        <span className="success-icon" aria-hidden="true">✓</span>
        <div>
          <h3>Registration complete</h3>
          <p>Thanks, {formData.fullName}. Your details have been submitted.</p>
        </div>
      </div>
    )
  }

  return (
    <form className="multistep-form demo-content" onSubmit={handleSubmit} noValidate>
      <ol className="stepper" aria-label="Registration steps">
        {stepLabels.map((label, index) => {
          const step = index + 1
          return (
            <li className={`stepper-item${step === currentStep ? ' is-current' : ''}${step < currentStep ? ' is-complete' : ''}`} key={label}>
              <span className="stepper-number">{step < currentStep ? '✓' : `0${step}`}</span>
              <span>{label}</span>
            </li>
          )
        })}
      </ol>

      {currentStep === 1 && (
        <div className="wizard-fields">
          <div className="form-field">
            <label className="field-label" htmlFor="wizard-full-name">Full name</label>
            <input id="wizard-full-name" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Your full name" aria-invalid={Boolean(errors.fullName)} />
            {errors.fullName && <p className="error-message">{errors.fullName}</p>}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="wizard-email">Email</label>
            <input id="wizard-email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="wizard-phone">Phone number</label>
            <input id="wizard-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Your phone number" aria-invalid={Boolean(errors.phone)} />
            {errors.phone && <p className="error-message">{errors.phone}</p>}
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="wizard-fields">
          <div className="form-field">
            <label className="field-label" htmlFor="wizard-username">Username</label>
            <input id="wizard-username" name="username" value={formData.username} onChange={handleChange} placeholder="Choose a username" aria-invalid={Boolean(errors.username)} />
            {errors.username && <p className="error-message">{errors.username}</p>}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="wizard-account-type">Account type</label>
            <select id="wizard-account-type" name="accountType" value={formData.accountType} onChange={handleChange}>
              <option>Student</option>
              <option>Professional</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="wizard-domain">Domain of interest</label>
            <select id="wizard-domain" name="domainInterest" value={formData.domainInterest} onChange={handleChange}>
              <option>Full Stack Web</option>
              <option>Frontend Development</option>
              <option>Backend Development</option>
              <option>UI/UX Design</option>
            </select>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="review-panel">
          <h3>Review your details</h3>
          <dl className="review-list">
            <div><dt>Full name</dt><dd>{formData.fullName}</dd></div>
            <div><dt>Email</dt><dd>{formData.email}</dd></div>
            <div><dt>Phone</dt><dd>{formData.phone}</dd></div>
            <div><dt>Username</dt><dd>{formData.username}</dd></div>
            <div><dt>Account type</dt><dd>{formData.accountType}</dd></div>
            <div><dt>Domain</dt><dd>{formData.domainInterest}</dd></div>
          </dl>
          <label className="terms-field">
            <input name="agreeToTerms" type="checkbox" checked={formData.agreeToTerms} onChange={handleChange} />
            <span>I agree to the terms and conditions.</span>
          </label>
          {errors.agreeToTerms && <p className="error-message">{errors.agreeToTerms}</p>}
        </div>
      )}

      <div className="wizard-actions">
        {currentStep > 1 && <button className="button button-secondary" type="button" onClick={handlePrevious}>← Previous</button>}
        {currentStep < 3
          ? <button className="button button-primary" type="button" onClick={handleNext}>Next step →</button>
          : <button className="button button-primary" type="submit">Submit ✓</button>}
      </div>
    </form>
  )
}

export default MultiStepForm
