import {Component} from 'react'
import {Navigate} from 'react-router-dom';
import Cookies from 'js-cookie'
import './index.css'
import OverviewItems from '../OverviewITems'
import RefrelItems from '../RefrelItems'
import Pagination from '../Pagination'
import Header from '../Header'
import Footer from '../Footer'
class Home extends Component{
    state = {
    productsList: [],
    service_details : {},
    isLoading: false,
    refrels: {},
    currentPage: 1,
    postsPerPage : 10,
        refrelsList : [],
        searchQuery: '',
        sortOrder: 'newest'
  }

  componentDidMount(){
    this.getRefferals()
  }
    setCurrentPagenew = (onPage) => {
        console.log(onPage)
        this.setState({
                currentPage: onPage,
        })
    }

    getRefferals = async (search) => {
        const jwtToken = Cookies.get('jwt_token')
        let url = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'
        if (search && String(search).trim() !== '') {
            const q = encodeURIComponent(String(search).trim())
            url += `?search=${q}`
        }

        this.setState({ isLoading: true })

        const options = {
                headers : {
                        Authorization : `Bearer ${jwtToken}`,
                },
                method : 'GET',
        }
        const response = await fetch(url, options)
        const data = await response.json()
        console.log('referrals response', url, data)

        const referrals = data.data?.referrals ?? []
        const sorted = this.sortReferrals(referrals, this.state.sortOrder)

        this.setState({
                productsList: data.data?.metrics ?? [],
                service_details: data.data?.serviceSummary ?? {},
                refrels : data.data?.referral ?? {},
                refrelsList : sorted,
                isLoading: false
        })
    }

    sortReferrals = (list, order) => {
        if (!Array.isArray(list)) return []
        const copy = [...list]
        copy.sort((a,b) => {
            const da = new Date(a.date).getTime() || 0
            const db = new Date(b.date).getTime() || 0
            if (order === 'oldest') return da - db
            // newest
            return db - da
        })
        return copy
    }

    onSearchChange = event => {
        this.setState({ searchQuery: event.target.value })
    }

    onSearchSubmit = event => {
        if (event && event.preventDefault) event.preventDefault()
        const { searchQuery } = this.state
        this.setState({ currentPage: 1 }, () => this.getRefferals(searchQuery))
    }

    onSortChange = event => {
        const sortOrder = event.target.value
        this.setState(prev => ({ sortOrder, currentPage: 1, refrelsList: this.sortReferrals(prev.refrelsList, sortOrder) }))
    }
  render(){
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
        return <Navigate to="/login" />
    }
    const {productsList, service_details, refrels, currentPage,postsPerPage,refrelsList} = this.state 
    const {activeReferrals, service, totalRefEarnings, yourReferrals} = service_details
    const {code, link} = refrels
    console.log(productsList)
    const lastPostIndex = currentPage * postsPerPage;
    const firstPostIndex = lastPostIndex - postsPerPage;
    const currentPosts = refrelsList.slice(firstPostIndex,lastPostIndex);
    console.log(currentPosts)
    return(
        
        <>
        <div className='main-home-conatiner'>
            <Header />
            <div className='home-upper-heading-container'>
                <h1 className='bashboard-heading'>
                    Referral Dashboard 
                </h1>
                <p className='home-sub-para'>Track your referrals, earnings, and partner activity in one place.</p>
                <div className='Overview-container'>

                <h2 className='Overview-heading'>
                    Overview
                </h2>
                <ul className='ul-overview-section'>
                    {
                        productsList.map((each) => (
                            <OverviewItems each={each} key={each.id} />
                        ))
                    }
                </ul>
                </div>
            </div>
            <div className='Home-service-summary-container'>
               <h2 className='Overview-heading'>Service Summary</h2>
               <ul className='service-summary-ul-container'>
                <li className="service-summary-li">
                        <p className='service-sub-heading'>SERVICE</p>
                        <p className='value-service-section-1'>{service}</p>
                    </li> 
                    <li className="service-summary-li">
                        <p className='service-sub-heading'>YOUR REFERRALS</p>
                        <p className='value-service-section'>{yourReferrals}</p>
                    </li> 
                    <li className="service-summary-li">
                        <p className='service-sub-heading'>ACTIVE REFERRALS</p>
                        <p className='value-service-section'>{activeReferrals}</p>
                    </li> 
                    
                    <li className="service-summary-li">
                        <p className='service-sub-heading'>TOTAL REF. EARNINGS</p>
                        <p className='value-service-section'>{totalRefEarnings}</p>
                    </li> 
                    
               </ul>
            </div>
            <div className='refer-friend-section'>
                <h2  className='Ovrefrel-links-sectionerview-heading' >Refer friends and earn more </h2>
                <div className='refrel-sub-section'>
                    <div className='refrel-links-section'>
                    <p className='refrel-link-heading'>YOUR REFERRAL LINK</p>
                    <div>
                        <input 
                        type="text"
                        className="input-refrel-section"
                        value={link}
                        />
                        <button className='btn-refrel-section'>Copy</button>
                    </div>
                    
                    </div>
                    <div className='refrel-links-section'>
                    <p className='refrel-link-heading'>YOUR REFERRAL CODE</p>
                    <div>
                        <input type="text"
                        className="input-refrel-section"
                        value={code}
                        />
                        <button className='btn-refrel-section'>Copy</button>
                    </div>
                    </div>
                </div>
            </div>
            <div className="all-refrel-sections">
                <h2  className='all-refel-heading' >All referrals</h2>
                <div className="all-refrrels-sorting-section">
                                        <div className='all-refrrels-sub-sortin-section'> 
                                                <label htmlFor="serviceName" className='label-all-referrals'>Search</label>
                                                <form className='search-form' onSubmit={this.onSearchSubmit}>
                                                    <input type="search" className='search-referral-section' 
                                                        placeholder="Name or service" 
                                                        value={this.state.searchQuery}
                                                        onChange={this.onSearchChange}
                                                    />
                                                    <button type="submit" className='search-button'>Search</button>
                                                </form>
                    </div>
                    <div className='all-refrrels-sub-sortin-section1' >
                        <label htmlFor="serviceName" className='label-all-referrals'>Sort by date</label>
                        <select className='select-option-input' value={this.state.sortOrder} onChange={this.onSortChange}>
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>
                    </div>
                </div>
                <ul className='ul-list-container-all-ref-main-headings'>
                    <li className='li-all-ref-headings'>NAME</li>
                    <li className='li-all-ref-headings'>SERVICE</li>
                    <li className='li-all-ref-headings'>DATE</li>
                    <li className='li-all-ref-headings'>PROFIT</li>
                </ul>
                <ul className='refrel-all-value-ul-container'>
                    {
                        currentPosts.map((each, index) => (
                            <RefrelItems eachITem={each} key={each.id ?? index} />
                        ))
                    }
                </ul>
                <div className='lower-all-relrel-div'>
                    <p>Showing 1-10 0f 50 entries</p>
                    <Pagination totalPosts={refrelsList.length} postsPerPage={postsPerPage} mainSetCurrentPage={this.setCurrentPagenew} currentPage={currentPage}/>
                </div>
            </div>
        </div>
        <Footer />
    </>      
        
    )
  }

}

export default Home 
