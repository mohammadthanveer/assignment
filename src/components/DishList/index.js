import DishCard from '../DishCard'

import './index.css'

function DishList(props) {
  const {dishesList, onClickAddToList} = props
  return (
    <ul className="dish-list">
      {dishesList.map(eachDish => (
        <DishCard
          key={eachDish.id}
          dishDetails={eachDish}
          onClickAddToList={onClickAddToList}
        />
      ))}
    </ul>
  )
}
export default DishList
