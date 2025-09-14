import DishCardRemove from '../DishCardRemove'

function SelectedItems(props) {
  const {selectedList, onClickRemoveItem} = props
  return (
    <>
      <ul className="dish-list">
        {selectedList.map(eachItem => (
          <DishCardRemove
            removeDetails={eachItem}
            key={eachItem.id}
            onClickRemoveItem={onClickRemoveItem}
          />
        ))}
      </ul>
    </>
  )
}
export default SelectedItems
