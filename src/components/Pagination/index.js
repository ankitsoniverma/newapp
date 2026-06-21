import './index.css'

const Pagination = ({ totalPosts, postsPerPage, mainSetCurrentPage, currentPage }) => {
    const pages = [];
    const totalPages = Math.max(1, Math.ceil((totalPosts || 0) / (postsPerPage || 1)));
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    const setCurrentPage = (page) => {
        if (typeof mainSetCurrentPage === 'function') {
            mainSetCurrentPage(page)
        }
    }

    return (
        <div className="pagination-container">
            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={page === currentPage ? 'pagination-button active' : 'pagination-button'}
                >
                    {page}
                </button>
            ))}
        </div>
    )
}

export default Pagination