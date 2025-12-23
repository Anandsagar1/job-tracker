const statusStyles = {
  Applied: 'bg-sky-500/15 text-sky-100 ring-1 ring-sky-400/30',
  Interview: 'bg-amber-500/15 text-amber-100 ring-1 ring-amber-400/30',
  Offer: 'bg-emerald-500/15 text-emerald-100 ring-1 ring-emerald-400/30',
  Rejected: 'bg-rose-500/15 text-rose-100 ring-1 ring-rose-400/30',
}

export default function JobCard({ job, onEdit, onDelete }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl hover:shadow-slate-950/40">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-300">
            {job.company}
          </p>
          <h3 className="text-xl font-semibold text-white">{job.role}</h3>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusStyles[job.status]}`}
        >
          {job.status}
        </span>
      </div>
      <dl className="grid grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs uppercase tracking-widest text-slate-400">
            Location
          </dt>
          <dd className="font-semibold text-white">{job.location || '—'}</dd>
        </div>
        <div className="space-y-1">
          <dt className="text-xs uppercase tracking-widest text-slate-400">
            Date applied
          </dt>
          <dd className="font-semibold text-white">{job.dateApplied || '—'}</dd>
        </div>
        <div className="space-y-1 sm:col-span-2">
          <dt className="text-xs uppercase tracking-widest text-slate-400">Link</dt>
          <dd className="font-semibold text-white">
            {job.link ? (
              <a
                className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200"
                href={job.link}
                target="_blank"
                rel="noreferrer"
              >
                View posting
              </a>
            ) : (
              '—'
            )}
          </dd>
        </div>
      </dl>
      {job.notes && (
        <p className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-sm text-slate-200 shadow-inner shadow-slate-950/30">
          {job.notes}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 shadow-md shadow-slate-950/30 transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          onClick={() => onEdit(job)}
          aria-label={`Edit job at ${job.company} for ${job.role}`}
        >
          Edit
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-100 shadow-md shadow-slate-950/30 transition hover:bg-rose-500/20 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          onClick={() => onDelete(job.id)}
          aria-label={`Delete job at ${job.company} for ${job.role}`}
        >
          Delete
        </button>
      </div>
    </article>
  )
}
