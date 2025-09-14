import './index.css'

function TabItem(props) {
  const {tabDetails, onChangeActiveTabId, isSelected, count} = props
  const {displayText, tabId} = tabDetails
  const selectedButton = isSelected ? 'select' : 'tab-button'

  const onClickTabItem = () => {
    onChangeActiveTabId(tabId)
  }
  return (
    <li>
      <button className={selectedButton} type="button" onClick={onClickTabItem}>
        {displayText} <span>{count}</span>
      </button>
    </li>
  )
}
export default TabItem
