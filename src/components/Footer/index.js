import './index.css'
import { FaRegCopyright } from "react-icons/fa";
import { Link } from 'react-router-dom'

const Footer = () => {
    return(
        <div className='footer-container'>
            <p className='footer-heading'><Link to="/home" className="footer-link">Go Business</Link></p>
            <ul className='ul-foooter'>
                <li>
                    About
                </li>
                <li>
                    Contact
                </li>
                <li>
                    Privacy
                </li>
                <li>
                    Terms
                </li>
            </ul>
            <p className='para-foooter'><FaRegCopyright /> 2024 Go Business, Inc.</p>
        </div>
    )
}

export default Footer