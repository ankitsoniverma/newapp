import './index.css'
import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="notfound-container">
    <h1 className="notfound-title">404 Page Not Found</h1>
    <p className="notfound-sub">The page you're looking for doesn't exist.</p>
    <Link to="/home" className="notfound-link">Go back to dashboard</Link>
  </div>
)

export default NotFound
