const inputStyles =
  'w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3.5 py-3 text-slate-100 placeholder:text-slate-500 shadow-inner shadow-slate-950/30 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/80'
const labelStyles = 'text-sm font-semibold text-slate-200'
const buttonBase =
  'inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition shadow-lg shadow-slate-950/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900'
const primaryBtn =
  'bg-gradient-to-r from-sky-400 to-blue-500 text-slate-950 hover:from-sky-300 hover:to-blue-400 focus:ring-sky-300'
const ghostBtn =
  'border border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700 focus:ring-slate-400'

export default function JobForm({
  formData,
  onFieldChange,
  onSubmit,
  onCancel,
  isEditing,
  formError,
  statusOptions,
  today,
}) {
  return (
    <form
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="space-y-2">
        <label className={labelStyles} htmlFor="company">
          Company *
        </label>
        <input
          id="company"
          name="company"
          className={inputStyles}
          value={formData.company}
          onChange={(e) => onFieldChange('company', e.target.value)}
          placeholder="Acme Corp"
          required
        />
      </div>

      <div className="space-y-2">
        <label className={labelStyles} htmlFor="role">
          Role *
        </label>
        <input
          id="role"
          name="role"
          className={inputStyles}
          value={formData.role}
          onChange={(e) => onFieldChange('role', e.target.value)}
          placeholder="Frontend Engineer"
          required
        />
      </div>

      <div className="space-y-2">
        <label className={labelStyles} htmlFor="location">
          Location
        </label>
        <input
          id="location"
          name="location"
          className={inputStyles}
          value={formData.location}
          onChange={(e) => onFieldChange('location', e.target.value)}
          placeholder="Remote / City"
        />
      </div>

      <div className="space-y-2">
        <label className={labelStyles} htmlFor="status">
          Status
        </label>
        <select
          id="status"
          name="status"
          className={inputStyles}
          value={formData.status}
          onChange={(e) => onFieldChange('status', e.target.value)}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className={labelStyles} htmlFor="dateApplied">
          Date applied
        </label>
        <input
          id="dateApplied"
          name="dateApplied"
          type="date"
          className={inputStyles}
          value={formData.dateApplied}
          onChange={(e) => onFieldChange('dateApplied', e.target.value)}
          max={today}
        />
      </div>

      <div className="space-y-2">
        <label className={labelStyles} htmlFor="link">
          Job link
        </label>
        <input
          id="link"
          name="link"
          type="url"
          className={inputStyles}
          value={formData.link}
          onChange={(e) => onFieldChange('link', e.target.value)}
          placeholder="https://company.com/careers/role"
        />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <label className={labelStyles} htmlFor="notes">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          className={`${inputStyles} min-h-[120px] resize-y`}
          value={formData.notes}
          onChange={(e) => onFieldChange('notes', e.target.value)}
          rows={3}
          placeholder="Interviewers, next steps, reminders..."
        />
      </div>

      {formError && (
        <div
          className="sm:col-span-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-sm font-semibold text-rose-100"
          role="alert"
          aria-live="assertive"
        >
          {formError}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          className={`${buttonBase} ${primaryBtn}`}
          aria-label="Save job"
        >
          {isEditing ? 'Update job' : 'Add job'}
        </button>
        {isEditing && (
          <button
            type="button"
            className={`${buttonBase} ${ghostBtn}`}
            onClick={onCancel}
            aria-label="Cancel editing"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
