import { Link } from 'react-router-dom'

function BackLink({ to, children }) {
  return (
    <Link to={to} className="back-link">
      <svg
        className="back-link-arrow"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M19 12H5m7 7-7-7 7-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {children}
    </Link>
  )
}

export default BackLink
