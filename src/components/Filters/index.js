import {GoSearch} from 'react-icons/go'

import './index.css'

function Filters(props) {
  const {onChangeSearchInput, searchInput} = props

  const clickSearchInput = () => {
    onChangeSearchInput()
  }
  return (
    <div className="search-container">
      <input
        type="search"
        placeholder="< Search dish for your party..."
        className="search"
        onChange={clickSearchInput}
        value={searchInput}
      />
      <GoSearch className="search-icon" />
    </div>
  )
}
export default Filters
