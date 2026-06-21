import './index.css'
import { Component } from 'react'
import Header from '../Header'
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link } from 'react-router-dom'
class ReferralItemDetails extends Component {
    state = {referalData: {}, isLoading : true}

    componentDidMount(){
        this.getReferalsData()
    }

    getReferalsData = async () => {
        // support both react-router v5 (`this.props.match.params`) and v6 (props.params via HOC)
        const id = this.props.params?.id ?? (this.props.match && this.props.match.params && this.props.match.params.id)
        if (!id) {
            // no id available; avoid trying to fetch
            this.setState({ isLoading: false })
            return
        }

        const response = await fetch(`https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`)
        const data = await response.json()

        this.setState({
            referalData : data ,
            isLoading : false
        })
    }

    renderRefrelsData = () =>{
        return(

            <div className='detail-main-section'>
                <Header />
                <Link to="/home" ><p className='back-to-dashboard'><FaArrowLeftLong />Back to dashboard</p></Link>
                <div>
                    <h1 className='detailed-referral-heading'>
                        Referral Details 
                    </h1>
                    <p className='para-details'>Full information for this referral partner</p>
                </div>
                <div className='cardItem'>
                    <h2>
                        Not Able to fetch referrel details 
                    </h2>
                </div>
            </div>
        )
    }

    render(){
        const {isLoading, referalData} = this.state
        console.log(referalData)
        return(
            <div className='moreDetailsRefrel'>
                {
                    isLoading ? (
                        <p>LOADING ......</p>
                    ):(
                        this.renderRefrelsData()
                    )
                }
            </div>
        )
    }
}



export default ReferralItemDetails