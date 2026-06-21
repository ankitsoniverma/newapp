import { Link } from 'react-router-dom'
import './index.css'

const RefrelItems = (props) => {
    const {eachITem} = props
    const {id,name,serviceName,date,profit} = eachITem
    return(
        <li className='main-list'>
        <p className='li-all-ref-headingss'>{name}</p>
        <p className='li-all-ref-headingss'>{serviceName}</p>
        <Link to={`/referral/${id}`} ><p className='li-all-ref-headingss-link'>{date}</p></Link>
        <p className='li-all-ref-headingss'>{profit}</p>
        </li>
    )
}

export default RefrelItems