import './index.css'
import Cookies from 'js-cookie'
import { useNavigate, Link } from 'react-router-dom'

const Header = () => {
    const navigate = useNavigate()

    const onLogout = () => {
        Cookies.remove('jwt_token')
        navigate('/login', { replace: true })
    }

    return(
        <div className='header-container'>
            <h2>
                <Link to="/home" className='header-heading'>Go Business</Link>
            </h2>
            <div>
                <button className='tyr-for-free'>Try for free</button>
                <button className='logout' onClick={onLogout}>Log Out</button>
            </div>
        </div>
    )
}

export default Header