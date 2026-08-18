import { useState, useEffect } from 'react'
import './App.css'

/* Smoothly scroll to a section by id, respecting reduced-motion preference. */
function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
}

/* ===================== TOAST NOTIFICATION ===================== */
function ToastNotification({ message, onClose }) {
  if (!message) return null
  return (
    <div className="toast-notification" role="status">
      <span>{message}</span>
      <button onClick={onClose} aria-label="Close notification">&times;</button>
    </div>
  )
}

/* ===================== DEMO MODAL ===================== */
function DemoModal({ title, content, onClose }) {
  if (!content) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">&times;</button>
        </div>
        <div className="modal-body">
          <p>{content}</p>
        </div>
        <button className="btn btn-primary" onClick={onClose}>Got it</button>
      </div>
    </div>
  )
}

/* ===================== NAVBAR ===================== */
function Navbar({ onNavigate, onLogoClick }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (id) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a
          href="#top"
          className="navbar-logo"
          onClick={(e) => {
            e.preventDefault()
            onLogoClick()
            handleNavClick('top')
          }}
          aria-label="Trace Homepage"
        >
          <span className="logo-text">trace</span>
          <span className="logo-dot"></span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#product" onClick={(e) => { e.preventDefault(); handleNavClick('product') }}>Product</a></li>
          <li><a href="#insights" onClick={(e) => { e.preventDefault(); handleNavClick('insights') }}>Insights</a></li>
          <li><a href="#pricing" onClick={(e) => { e.preventDefault(); handleNavClick('pricing') }}>Pricing</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about') }}>About</a></li>
        </ul>
        <button className="nav-cta" onClick={() => handleNavClick('cta')}>Get Started</button>
      </div>
    </header>
  )
}

/* ===================== HERO ===================== */
function Hero({ onNavigate }) {
  return (
    <section id="top" className="hero">
      <div className="section-container">
        <div className="hero-content">
          <div className="eyebrow">PRODUCT ANALYTICS</div>
          <h1>Product intelligence, without the noise.</h1>
          <p className="hero-description">
            Trace helps product teams understand how people actually use their product, catch
            meaningful changes early, and know why those changes happened &mdash; without digging
            through raw event logs.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-primary btn-large" onClick={() => onNavigate('product')}>
              Explore Trace
            </button>
            <button className="btn btn-secondary btn-large" onClick={() => onNavigate('insights')}>
              See how it works
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-dashboard-preview">
            <div className="dashboard-header">
              <div className="dashboard-title-group">
                <span className="dashboard-title">Product Overview</span>
                <span className="demo-indicator">
                  <span className="demo-dot"></span> Demo
                </span>
              </div>
              <div className="dashboard-date">Last 7 days</div>
            </div>
            <div className="chart-placeholder">
              <svg viewBox="0 0 300 150" className="simple-chart" role="img" aria-label="Activity trend chart preview">
                <polyline
                  points="0,120 30,90 60,95 90,60 120,70 150,40 180,50 210,30 240,45 270,20 300,35"
                  fill="none"
                  stroke="var(--dash-accent)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="0,120 30,100 60,105 90,85 120,90 150,75 180,80 210,70 240,75 270,60 300,70"
                  fill="none"
                  stroke="var(--dash-accent)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.6"
                />
              </svg>
            </div>
            <div className="dashboard-stats">
              <div className="stat-item">
                <span className="stat-label">Active Users</span>
                <span className="stat-value">24.5K</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Avg. Session</span>
                <span className="stat-value">4m 32s</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Conversion</span>
                <span className="stat-value">3.2%</span>
              </div>
            </div>
            <div className="illustrative-note">Illustrative product data</div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== INTERACTIVE DASHBOARD ===================== */
function InteractiveDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('7d')

  // Multiplier matrix to simulate realistic date-range data adjustments
  const timeMultipliers = {
    '7d': { factor: 1, label: 'Last 7 days' },
    '30d': { factor: 4.2, label: 'Last 30 days' },
    '90d': { factor: 12.8, label: 'Last 90 days' }
  }

  const dashboardData = {
    overview: {
      title: 'Overview',
      metrics: {
        '7d': [
          { label: 'Total Sessions', value: '145,230', change: '+12%' },
          { label: 'Avg. Duration', value: '4m 32s', change: '+8%' },
          { label: 'Bounce Rate', value: '32.5%', change: '-3%' },
          { label: 'Conversions', value: '4,650', change: '+15%' }
        ],
        '30d': [
          { label: 'Total Sessions', value: '612,400', change: '+18%' },
          { label: 'Avg. Duration', value: '4m 45s', change: '+10%' },
          { label: 'Bounce Rate', value: '30.1%', change: '-5%' },
          { label: 'Conversions', value: '19,530', change: '+22%' }
        ],
        '90d': [
          { label: 'Total Sessions', value: '1,858,900', change: '+24%' },
          { label: 'Avg. Duration', value: '5m 02s', change: '+14%' },
          { label: 'Bounce Rate', value: '28.4%', change: '-7%' },
          { label: 'Conversions', value: '59,400', change: '+31%' }
        ]
      },
      chartPoints: {
        '7d': '20,150 50,130 80,110 110,120 140,90 170,80 200,100 230,70 260,85 290,60 320,75 350,50 380,65',
        '30d': '20,160 50,140 80,125 110,95 140,110 170,75 200,85 230,55 260,65 290,45 320,50 350,35 380,40',
        '90d': '20,170 50,155 80,140 110,120 140,100 170,90 200,70 230,60 260,50 290,40 320,35 350,25 380,30'
      },
      events: [
        { badge: 'signup', type: 'signup', text: 'New enterprise user signup from production', time: '2 min ago' },
        { badge: 'conversion', type: 'conversion', text: 'Checkout purchase completed ($149)', time: '5 min ago' },
        { badge: 'error', type: 'error', text: 'Payment form validation warning caught', time: '8 min ago' },
        { badge: 'feature', type: 'feature', text: 'User accessed new dashboard analytics', time: '12 min ago' }
      ]
    },
    features: {
      title: 'Feature Usage',
      metrics: {
        '7d': [
          { label: 'Dashboard Views', value: '52,140', change: '+18%' },
          { label: 'Report Exports', value: '8,920', change: '+25%' },
          { label: 'Alerts Triggered', value: '1,240', change: '+5%' },
          { label: 'Integrations Used', value: '3,450', change: '+42%' }
        ],
        '30d': [
          { label: 'Dashboard Views', value: '218,900', change: '+22%' },
          { label: 'Report Exports', value: '37,400', change: '+29%' },
          { label: 'Alerts Triggered', value: '5,100', change: '+8%' },
          { label: 'Integrations Used', value: '14,800', change: '+48%' }
        ],
        '90d': [
          { label: 'Dashboard Views', value: '665,000', change: '+34%' },
          { label: 'Report Exports', value: '112,800', change: '+40%' },
          { label: 'Alerts Triggered', value: '15,600', change: '+12%' },
          { label: 'Integrations Used', value: '45,200', change: '+60%' }
        ]
      },
      chartPoints: {
        '7d': '20,140 50,120 80,130 110,90 140,105 170,70 200,80 230,60 260,75 290,50 320,40 350,55 380,45',
        '30d': '20,150 50,130 80,110 110,85 140,95 170,60 200,70 230,45 260,55 290,35 320,45 350,30 380,25',
        '90d': '20,165 50,145 80,120 110,100 140,80 170,65 200,50 230,40 260,35 290,25 320,30 350,20 380,18'
      },
      events: [
        { badge: 'feature', type: 'feature', text: 'Automated CSV report export completed', time: '1 min ago' },
        { badge: 'feature', type: 'feature', text: 'Slack alert integration webhook triggered', time: '4 min ago' },
        { badge: 'conversion', type: 'conversion', text: 'Custom dashboard layout saved by team admin', time: '10 min ago' },
        { badge: 'signup', type: 'signup', text: 'API key generated for webhook pipeline', time: '15 min ago' }
      ]
    },
    users: {
      title: 'User Analytics',
      metrics: {
        '7d': [
          { label: 'New Users', value: '12,540', change: '+28%' },
          { label: 'Returning Users', value: '98,230', change: '+6%' },
          { label: 'Churned Users', value: '2,140', change: '-15%' },
          { label: 'Avg. Lifetime Value', value: '$1,240', change: '+22%' }
        ],
        '30d': [
          { label: 'New Users', value: '52,800', change: '+32%' },
          { label: 'Returning Users', value: '412,500', change: '+9%' },
          { label: 'Churned Users', value: '8,900', change: '-19%' },
          { label: 'Avg. Lifetime Value', value: '$1,310', change: '+25%' }
        ],
        '90d': [
          { label: 'New Users', value: '160,200', change: '+41%' },
          { label: 'Returning Users', value: '1,250,000', change: '+14%' },
          { label: 'Churned Users', value: '26,400', change: '-24%' },
          { label: 'Avg. Lifetime Value', value: '$1,450', change: '+30%' }
        ]
      },
      chartPoints: {
        '7d': '20,130 50,115 80,125 110,100 140,85 170,95 200,65 230,75 260,50 290,60 320,45 350,35 380,30',
        '30d': '20,145 50,125 80,105 110,90 140,75 170,80 200,55 230,60 260,40 290,45 320,30 350,25 380,20',
        '90d': '20,160 50,140 80,115 110,95 140,70 170,60 200,45 230,35 260,30 290,25 320,20 350,15 380,12'
      },
      events: [
        { badge: 'signup', type: 'signup', text: 'New workspace invited 5 team members', time: '3 min ago' },
        { badge: 'conversion', type: 'conversion', text: 'Pro plan subscription renewed', time: '7 min ago' },
        { badge: 'feature', type: 'feature', text: 'User completed onboarding checklist (100%)', time: '11 min ago' },
        { badge: 'conversion', type: 'conversion', text: 'Annual billing upgrade confirmed', time: '18 min ago' }
      ]
    }
  }

  const currentTabObj = dashboardData[activeTab]
  const currentMetrics = currentTabObj.metrics[timeRange]
  const currentChartPoints = currentTabObj.chartPoints[timeRange]
  const currentEvents = currentTabObj.events

  return (
    <section id="product" className="interactive-dashboard">
      <div className="section-container">
        <div className="section-header">
          <h2>Real-time Analytics</h2>
          <p>See exactly what's happening in your product, as it happens</p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-tabs-bar">
            <div className="dashboard-tabs" role="tablist" aria-label="Dashboard views">
              {Object.entries(dashboardData).map(([key, data]) => (
                <button
                  key={key}
                  role="tab"
                  className={`tab-button ${activeTab === key ? 'active' : ''}`}
                  onClick={() => setActiveTab(key)}
                  aria-selected={activeTab === key}
                  aria-controls={`tabpanel-${key}`}
                  id={`tab-${key}`}
                >
                  {data.title}
                </button>
              ))}
            </div>

            <div className="time-range-controls">
              <label htmlFor="time-range-select">Time Period:</label>
              <select
                id="time-range-select"
                className="time-selector"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                aria-label="Select time range for analytics data"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>
          </div>

          <div className="tab-content" id={`tabpanel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
            <div className="metrics-grid">
              {currentMetrics.map((metric, idx) => (
                <div key={idx} className="metric-card">
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-value">{metric.value}</div>
                  <div className={`metric-change ${metric.change.startsWith('+') ? 'positive' : 'negative'}`}>
                    {metric.change.startsWith('+') ? '↑' : '↓'} {metric.change}
                  </div>
                </div>
              ))}
            </div>

            <div className="chart-area">
              <div className="chart-header">
                <span>Activity Trend ({timeMultipliers[timeRange].label})</span>
                <span className="illustrative-note" style={{ margin: 0 }}>Illustrative product data</span>
              </div>
              <svg viewBox="0 0 400 200" className="activity-chart" role="img" aria-label={`Activity chart for ${currentTabObj.title} (${timeRange})`}>
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--dash-accent)" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="var(--dash-accent)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid horizontal lines */}
                <line x1="20" y1="40" x2="380" y2="40" stroke="var(--dash-border)" strokeDasharray="3 3" />
                <line x1="20" y1="90" x2="380" y2="90" stroke="var(--dash-border)" strokeDasharray="3 3" />
                <line x1="20" y1="140" x2="380" y2="140" stroke="var(--dash-border)" strokeDasharray="3 3" />

                {/* Area under curve */}
                <polygon
                  points={`20,180 ${currentChartPoints} 380,180`}
                  fill="url(#chartGradient)"
                />

                {/* Line */}
                <polyline
                  points={currentChartPoints}
                  fill="none"
                  stroke="var(--dash-accent)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="recent-events">
              <h4>Recent Activity Stream</h4>
              <div className="event-list">
                {currentEvents.map((evt, idx) => (
                  <div key={idx} className="event-item">
                    <div className="event-main">
                      <span className={`event-badge badge-${evt.badge}`}>{evt.badge}</span>
                      <span className="event-text">{evt.text}</span>
                    </div>
                    <span className="event-time">{evt.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== SIGNAL SECTION WITH EVIDENCE INTERACTION ===================== */
function SignalSection() {
  const [selectedSignalIndex, setSelectedSignalIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)

  const signals = [
    {
      id: 'checkout',
      badge: 'SIGNAL DETECTED',
      title: 'Checkout completion changed',
      metric: '+23%',
      isPositive: true,
      label: 'Increase',
      factorName: 'Recommendation feature',
      factorTime: 'Enabled 2 days ago',
      evidenceList: [
        { label: 'Recommendation module enabled', time: '2 days ago' },
        { label: 'Checkout completion: 3.2% → 4.1%', time: 'Since feature launch' },
        { label: 'Related event: Product recommendation viewed', time: '+340% engagement' }
      ]
    },
    {
      id: 'onboarding',
      badge: 'ANOMALY DETECTED',
      title: 'Onboarding drop-off detected',
      metric: '-14%',
      isPositive: false,
      label: 'Reduction in drop-off',
      factorName: 'Simplified signup step 2',
      factorTime: 'Deployed yesterday',
      evidenceList: [
        { label: 'Signup step 2 form fields reduced (5 → 3)', time: 'Yesterday' },
        { label: 'Time spent on step 2: 95s → 42s', time: 'Post-deploy' },
        { label: 'Completion rate improvement: +18.4%', time: 'Last 24 hours' }
      ]
    },
    {
      id: 'latency',
      badge: 'PERFORMANCE SIGNAL',
      title: 'Dashboard query latency improved',
      metric: '-45ms',
      isPositive: true,
      label: 'Faster response',
      factorName: 'Redis caching layer',
      factorTime: 'Configured 3 days ago',
      evidenceList: [
        { label: 'Redis cache hit ratio reached 94%', time: '3 days ago' },
        { label: 'P95 render time: 180ms → 135ms', time: 'System-wide' },
        { label: 'Export queries resolved without timeout', time: '99.9% uptime' }
      ]
    }
  ]

  const currentSignal = signals[selectedSignalIndex]

  return (
    <section id="insights" className="signal-section">
      <div className="section-container">
        <div className="section-header">
          <h2>Find the signal behind the numbers.</h2>
          <p>Know what changed. Know why.</p>
        </div>

        <div className="signal-selector-tabs">
          {signals.map((sig, idx) => (
            <button
              key={sig.id}
              className={`signal-tab ${selectedSignalIndex === idx ? 'active' : ''}`}
              onClick={() => {
                setSelectedSignalIndex(idx)
                setExpanded(false)
              }}
            >
              Signal {idx + 1}: {sig.title.split(' ')[0]} {sig.metric}
            </button>
          ))}
        </div>

        <div className={`signal-card ${expanded ? 'expanded' : ''}`}>
          <div className="signal-header">
            <span className="signal-badge">
              <span className="pulse-dot" style={{ backgroundColor: 'var(--accent)' }}></span>
              {currentSignal.badge}
            </span>
            <span className="illustrative-note" style={{ margin: 0 }}>Illustrative product data</span>
          </div>

          <div className="signal-content">
            <h3>{currentSignal.title}</h3>
            <div className="signal-metric-row">
              <div className="signal-metric">
                <span className={`signal-value ${!currentSignal.isPositive ? 'negative' : ''}`}>
                  {currentSignal.metric}
                </span>
                <span className="signal-label">{currentSignal.label}</span>
              </div>
              <div className="signal-trend">
                <svg viewBox="0 0 100 40" className="trend-chart" role="img" aria-label="Signal trend line">
                  <polyline
                    points={currentSignal.isPositive ? "5,32 25,24 45,28 65,14 85,18 95,6" : "5,8 25,12 45,18 65,24 85,22 95,34"}
                    fill="none"
                    stroke={currentSignal.isPositive ? "var(--color-success)" : "var(--color-danger)"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <p className="signal-text">Likely connected to:</p>
            <div className="signal-factor">
              <strong>{currentSignal.factorName}</strong>
              <small>{currentSignal.factorTime}</small>
            </div>
          </div>

          {expanded && (
            <div className="signal-evidence">
              <h4>Supporting Evidence & Root Cause Analysis</h4>
              <div className="evidence-list">
                {currentSignal.evidenceList.map((item, idx) => (
                  <div key={idx} className="evidence-item">
                    <span className="evidence-label">{item.label}</span>
                    <span className="evidence-time">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            className="signal-action"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            {expanded ? 'Hide evidence ↑' : 'View evidence →'}
          </button>
        </div>
      </div>
    </section>
  )
}

/* ===================== CAPABILITIES ===================== */
function Capabilities() {
  return (
    <section className="capabilities">
      <div className="section-container">
        <div className="section-header">
          <h2>Capabilities built for product teams</h2>
          <p>Everything you need to turn raw interactions into actionable product decisions.</p>
        </div>

        <div className="capabilities-grid">
          <div className="capability-card">
            <div className="capability-icon">
              {/* Custom SVG Icon: Event / Timeline Nodes (No Emoji) */}
              <svg viewBox="0 0 24 24" className="icon-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Understand icon">
                <circle cx="12" cy="6" r="2" />
                <circle cx="18" cy="12" r="2" />
                <circle cx="12" cy="18" r="2" />
                <circle cx="6" cy="12" r="2" />
                <line x1="12" y1="8" x2="18" y2="10" />
                <line x1="18" y1="14" x2="12" y2="16" />
                <line x1="12" y1="16" x2="6" y2="14" />
                <line x1="6" y1="10" x2="12" y2="8" />
              </svg>
            </div>
            <h3>Understand</h3>
            <p>See exactly what users do. Track every interaction, session, and journey through your product with automatic event classification.</p>
          </div>

          <div className="capability-card">
            <div className="capability-icon">
              {/* Custom SVG Icon: Anomaly Detection Chart (No Emoji) */}
              <svg viewBox="0 0 24 24" className="icon-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Detect icon">
                <path d="M3 3v18h18" />
                <path d="M18 9l-5 5-4-4-3 3" />
                <circle cx="13" cy="14" r="2" fill="var(--accent)" stroke="none" />
              </svg>
            </div>
            <h3>Detect</h3>
            <p>Spot meaningful changes before they become problems. Automated signal detection alerts your team to unusual conversion or drop-off shifts.</p>
          </div>

          <div className="capability-card">
            <div className="capability-icon">
              {/* Custom SVG Icon: Decision Checkmark / Insight Path (No Emoji) */}
              <svg viewBox="0 0 24 24" className="icon-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Decide icon">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3>Decide</h3>
            <p>Turn product signals into confident decisions. Share evidence with engineers, product managers, and executives in seconds.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== PRICING SECTION ===================== */
function PricingSection({ onSelectPlan }) {
  return (
    <section id="pricing" className="pricing">
      <div className="section-container">
        <div className="section-header">
          <h2>Simple, transparent pricing</h2>
          <p>Pay for what you use. No hidden fees or complex contracts.</p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <p className="price">$299<span>/mo</span></p>
            <p className="description">For early-stage product teams</p>
            <ul className="features-list">
              <li>Up to 10M events/month</li>
              <li>3 team seats</li>
              <li>Core signal detection</li>
              <li>Standard email support</li>
            </ul>
            <button className="btn btn-secondary" onClick={() => onSelectPlan('Starter')}>
              Select Starter
            </button>
          </div>

          <div className="pricing-card featured">
            <div className="badge">Most popular</div>
            <h3>Pro</h3>
            <p className="price">$999<span>/mo</span></p>
            <p className="description">For growing product organizations</p>
            <ul className="features-list">
              <li>Up to 100M events/month</li>
              <li>Unlimited team seats</li>
              <li>Automated root cause evidence</li>
              <li>Custom alert webhooks</li>
              <li>Priority 24/7 support</li>
            </ul>
            <button className="btn btn-primary" onClick={() => onSelectPlan('Pro')}>
              Select Pro
            </button>
          </div>

          <div className="pricing-card">
            <h3>Enterprise</h3>
            <p className="price">Custom</p>
            <p className="description">For high-scale enterprise platforms</p>
            <ul className="features-list">
              <li>Unlimited event volume</li>
              <li>Dedicated data engineer</li>
              <li>Custom SOC-2 & SLA guarantees</li>
              <li>Private cloud deployment</li>
            </ul>
            <button className="btn btn-secondary" onClick={() => onSelectPlan('Enterprise')}>
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== ABOUT SECTION ===================== */
function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="section-container">
        <div className="section-header">
          <h2>About Trace</h2>
          <p>Building tools for product teams who value signal over noise.</p>
        </div>

        <div className="about-content">
          <div className="about-block">
            <h3>Why We Built Trace</h3>
            <p>Most analytics platforms force product teams to become data engineers—wading through thousands of unindexed event logs just to figure out why retention dropped.</p>
            <p>Trace was designed with one focus: automated correlation. When something changes in your product metrics, Trace surfaces the supporting evidence instantly.</p>
          </div>

          <div className="about-block">
            <h3>Our Engineering Philosophy</h3>
            <p>We prioritize speed, clarity, and precision. We don't flood your screen with vanity charts or cluttered widgets.</p>
            <p>Every visualization in Trace is built to answer two simple questions: <em>What changed?</em> and <em>Why?</em></p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== FINAL CTA ===================== */
function FinalCTA({ onNavigate }) {
  return (
    <section id="cta" className="final-cta">
      <div className="section-container">
        <h2>Ready to find the signal?</h2>
        <p>Explore the Trace product intelligence demo now.</p>
        <button className="btn btn-primary btn-large" onClick={() => onNavigate('product')}>
          Explore Trace
        </button>
      </div>
    </section>
  )
}

/* ===================== FOOTER ===================== */
function Footer({ onNavigate, onOpenModal }) {
  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>trace</h4>
            <p>Product intelligence, without the noise.</p>
          </div>
          <div className="footer-section">
            <h5>Product</h5>
            <ul>
              <li><a href="#product" onClick={(e) => { e.preventDefault(); onNavigate('product') }}>Features</a></li>
              <li><a href="#pricing" onClick={(e) => { e.preventDefault(); onNavigate('pricing') }}>Pricing</a></li>
              <li><a href="#insights" onClick={(e) => { e.preventDefault(); onNavigate('insights') }}>Insights</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h5>Company</h5>
            <ul>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about') }}>About</a></li>
              <li><a href="#blog" onClick={(e) => { e.preventDefault(); onOpenModal('Blog', 'Blog & Case studies coming soon. Trace is a fictional product project.') }}>Blog</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); onOpenModal('Contact', 'Contact team@trace.app — Trace is a fictional product project for frontend assessment.') }}>Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h5>Legal</h5>
            <ul>
              <li><a href="#privacy" onClick={(e) => { e.preventDefault(); onOpenModal('Privacy Policy', 'Trace values data privacy. All data displayed on this site is illustrative demo data. No actual user telemetry is collected or stored.') }}>Privacy</a></li>
              <li><a href="#terms" onClick={(e) => { e.preventDefault(); onOpenModal('Terms of Service', 'Trace is a fictional product created for the Acdyon Technologies Frontend Challenge assessment.') }}>Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Trace. All rights reserved.</p>
          <span className="footer-bottom-note">Built for Acdyon Technologies Frontend Challenge</span>
        </div>
      </div>
    </footer>
  )
}

/* ===================== MAIN APP ===================== */
function App() {
  const [toastMessage, setToastMessage] = useState(null)
  const [modalData, setModalData] = useState(null)
  const [logoClickCount, setLogoClickCount] = useState(0)

  const handleNavigate = (id) => {
    scrollToId(id)
  }

  const handleSelectPlan = (planName) => {
    setToastMessage(`Demo Mode: ${planName} plan selected. Trace is a fictional product project.`)
  }

  const handleOpenModal = (title, content) => {
    setModalData({ title, content })
  }

  const handleLogoClick = () => {
    const newCount = logoClickCount + 1
    setLogoClickCount(newCount)
    if (newCount === 3) {
      setToastMessage('⚡ Easter Egg Unlocked! Trace signal-to-noise ratio: 100%.')
      setLogoClickCount(0)
    }
  }

  // Keyboard shortcut Easter egg: press 't' or 's'
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore keypress if user is typing inside an input/select
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
      if (e.key === 't' || e.key === 'T' || e.key === 's' || e.key === 'S') {
        setToastMessage('⚡ Keyboard Shortcut Triggered: Signal Mode Active!')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <Navbar onNavigate={handleNavigate} onLogoClick={handleLogoClick} />
      <main>
        <Hero onNavigate={handleNavigate} />
        <InteractiveDashboard />
        <SignalSection />
        <Capabilities />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <AboutSection />
        <FinalCTA onNavigate={handleNavigate} />
      </main>
      <Footer onNavigate={handleNavigate} onOpenModal={handleOpenModal} />

      <ToastNotification message={toastMessage} onClose={() => setToastMessage(null)} />
      <DemoModal
        title={modalData?.title}
        content={modalData?.content}
        onClose={() => setModalData(null)}
      />
    </>
  )
}

export default App
