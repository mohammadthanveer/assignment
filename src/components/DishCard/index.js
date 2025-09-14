import {useState} from 'react'

import {FaPlus} from 'react-icons/fa'

import IngredientModal from '../IngredientModal'

import './index.css'

function DishCard(props) {
  const [isClicked, setIsClicked] = useState(false)
  const {dishDetails, onClickAddToList} = props
  const {description, name, image, type, id, ingredients} = dishDetails
  const mealTypeImage =
    type === 'VEG'
      ? 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Veg_symbol.svg/1024px-Veg_symbol.svg.png'
      : 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Non_veg_symbol.svg/2048px-Non_veg_symbol.svg.png'
  const addItem = () => {
    onClickAddToList(id)
  }

  const clickToModal = () => {
    setIsClicked(prevState => !prevState)
  }
  return (
    <li className="list-item">
      <div className="first">
        <div className="name-container">
          <h1 className="name">{name}</h1>
          <img src={mealTypeImage} alt={type} className="type" />
        </div>
        <p className="description">{description}</p>
        <button className="button" type="button" onClick={clickToModal}>
          <img
            src="https://www.shutterstock.com/image-vector/cooking-rice-earthen-pot-earth-600nw-2134438829.jpg"
            className="pot"
            alt="pot"
          />
          <span>Ingredients</span>
        </button>
      </div>
      <div className="image-container">
        <img src={image} alt={name} className="real-image" />
        <button className="add-button" type="button" onClick={addItem}>
          <span>Add</span> <FaPlus className="fa-icon" />
        </button>
      </div>

      {isClicked ? (
        <IngredientModal
          ingredients={ingredients}
          description={description}
          headName={name}
          image={image}
        />
      ) : (
        ''
      )}
    </li>
  )
}
export default DishCard
