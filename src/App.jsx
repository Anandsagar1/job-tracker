import { useMemo, useState } from 'react'
import Filters from './components/Filters'
import JobForm from './components/JobForm'
import JobList from './components/JobList'
import { useLocalStorage } from './hooks/useLocalStorage'
import { validateJob } from './utils/validators'

const STATUS_OPTIONS = ['Applied', 'Interview', 'Offer', 'Rejected']

const getToday = () => new Date().toISOString().split('T')[0]

const createEmptyForm = () => ({
  company: '',
  role: '',
  location: '',
  status: 'Applied',
  dateApplied: getToday(),
  notes: '',
  link: '',
})

function App() {
  const [jobs, setJobs] = useLocalStorage('jobs', [])
  const [formData, setFormData] = useState(createEmptyForm)
  const [editingId, setEditingId] = useState(null)
  const [formError, setFormError] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('desc')

  const resetForm = () => {
    setFormData(createEmptyForm())
    setEditingId(null)
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationError = validateJob(formData)
    if (validationError) {
      setFormError(validationError)
      return
    }

    const cleaned = {
      ...formData,
      company: formData.company.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      notes: formData.notes.trim(),
      link: formData.link.trim(),
      dateApplied: formData.dateApplied || getToday(),
    }

    if (editingId) {
      setJobs((prev) =>
        prev.map((job) => (job.id === editingId ? { ...job, ...cleaned } : job)),
      )
    } else {
      const newJob = {
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()),
        ...cleaned,
      }
      setJobs((prev) => [newJob, ...prev])
    }

    resetForm()
  }

  const handleEdit = (job) => {
    setEditingId(job.id)
    setFormData({
      company: job.company || '',
      role: job.role || '',
      location: job.location || '',
      status: job.status || 'Applied',
      dateApplied: job.dateApplied || getToday(),
      notes: job.notes || '',
      link: job.link || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (id) => {
    const confirmDelete = window.confirm('Delete this job? This cannot be undone.')
    if (!confirmDelete) return
    setJobs((prev) => prev.filter((job) => job.id !== id))
    if (id === editingId) resetForm()
  }

  const filteredAndSortedJobs = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    const filtered = jobs.filter((job) => {
      const matchesStatus = statusFilter === 'all' || job.status === statusFilter
      const matchesSearch =
        !term ||
        job.company.toLowerCase().includes(term) ||
        job.role.toLowerCase().includes(term)
      return matchesStatus && matchesSearch
    })

    return filtered.sort((a, b) => {
      const dateA = new Date(a.dateApplied)
      const dateB = new Date(b.dateApplied)
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB
    })
  }, [jobs, searchTerm, statusFilter, sortOrder])

  const inProgressCount = useMemo(
    () =>
      jobs.filter((job) => job.status === 'Applied' || job.status === 'Interview')
        .length,
    [jobs],
  )

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-br from-sky-600/25 via-blue-600/20 to-indigo-700/25 p-6 shadow-2xl shadow-sky-900/40 sm:p-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-100/80">
              Job Application Tracker
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Stay on top of every opportunity
            </h1>
            <p className="max-w-3xl text-sm text-slate-200 sm:text-base">
              Add roles, track progress, and keep notes in one place. Data stays
              local in your browser.
            </p>
          </div>
          <div className="grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-sm text-slate-200/80">Total jobs</p>
              <p className="text-3xl font-semibold tracking-tight text-white">
                {jobs.length}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-sm text-slate-200/80">In progress</p>
              <p className="text-3xl font-semibold tracking-tight text-white">
                {inProgressCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-sm text-slate-200/80">Applied this week</p>
              <p className="text-3xl font-semibold tracking-tight text-white">
                {
                  jobs.filter((job) => {
                    const weekAgo = new Date()
                    weekAgo.setDate(weekAgo.getDate() - 7)
                    return new Date(job.dateApplied) >= weekAgo
                  }).length
                }
              </p>
            </div>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl shadow-slate-950/40 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                {editingId ? 'Edit job' : 'Add a new job'}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {editingId ? 'Update listing' : 'New opportunity'}
              </h2>
            </div>
          </div>
          <div className="mt-4">
            <JobForm
              formData={formData}
              onFieldChange={handleFieldChange}
              onSubmit={handleSubmit}
              onCancel={resetForm}
              isEditing={Boolean(editingId)}
              formError={formError}
              statusOptions={STATUS_OPTIONS}
              today={getToday()}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl shadow-slate-950/40 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Your pipeline
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Jobs overview
              </h2>
            </div>
            <Filters
              statusFilter={statusFilter}
              sortOrder={sortOrder}
              searchTerm={searchTerm}
              onStatusChange={setStatusFilter}
              onSortChange={setSortOrder}
              onSearchChange={setSearchTerm}
              statusOptions={STATUS_OPTIONS}
            />
          </div>

          <div className="mt-4">
            <JobList
              jobs={filteredAndSortedJobs}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
