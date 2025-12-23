import JobCard from './JobCard'

export default function JobList({ jobs, onEdit, onDelete }) {
  if (!jobs.length) {
    return (
      <div
        className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 px-6 py-8 text-center shadow-inner shadow-slate-950/30"
        role="status"
        aria-live="polite"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          No jobs yet
        </p>
        <p className="mt-2 text-sm text-slate-200">
          Add your first application above or adjust your filters to see matching
          results.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}
