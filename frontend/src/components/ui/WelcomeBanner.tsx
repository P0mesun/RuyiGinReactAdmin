interface WelcomeBannerProps {
  title: string
  subtitle: string
  dateTime: string
  stats: { value: string; label: string }[]
}

export function WelcomeBanner({ title, subtitle, dateTime, stats }: WelcomeBannerProps) {
  return (
    <div className="welcome-banner">
      <div className="welcome-info">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <div className="date">{dateTime}</div>
      </div>
      <div className="welcome-stats">
        {stats.map((s, i) => (
          <div className="welcome-stat-item" key={i}>
            <div className="num">{s.value}</div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
