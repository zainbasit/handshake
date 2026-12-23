const details = [
  { label: 'When', value: 'December 1, 2027', note: '12/01/2027' },
  { label: 'Where', value: 'Times Square, NYC' },
  { label: 'For', value: 'New Yorkers' },
  { label: 'Tickets', value: 'No sign-up needed', note: 'Just show up.' },
]

export function EventDetails() {
  return (
    <dl className="grid grid-cols-1 border-t border-border sm:grid-cols-2">
      {details.map((item) => (
        <div
          key={item.label}
          className="flex items-start gap-4 border-b border-border py-6 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
        >
          <span aria-hidden="true" className="mt-2 size-3 shrink-0 rounded-full bg-primary" />
          <div className="flex flex-col gap-1">
            <dt className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{item.label}</dt>
            <dd className="text-xl font-semibold text-foreground">{item.value}</dd>
            {item.note ? <dd className="text-sm leading-relaxed text-muted-foreground">{item.note}</dd> : null}
          </div>
        </div>
      ))}
    </dl>
  )
}
