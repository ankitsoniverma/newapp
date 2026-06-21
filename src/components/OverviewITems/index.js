import './index.css'

const OverviewItems = props => {
    const {each} = props 
    const {label,value} = each
    return(
        <li className="overview-item">
            <p className='value-text'>{value}</p>
            <p className='label-text'>{label}</p>
        </li>
    )
}

export default OverviewItems