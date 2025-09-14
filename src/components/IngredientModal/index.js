import Popup from 'react'

import './index.css'

function IngredientModal(props) {
  const {ingredients, description, headName, image} = props
  const {name, quantity} = ingredients
  return (
    <div className="popup-container">
      <Popup
        modal
        trigger={
          <button type="button" className="trigger-button">
            Trigger
          </button>
        }
      >
        {close => (
          <>
            <div className="ingredients-container">
              <h1>Ingredients List</h1>
              <div className="middle">
                <div className="name-description">
                  <h1 className="heading">{headName}</h1>
                  <p className="description">{description}</p>
                </div>
                <img src={image} alt={headName} className="ingredient-image" />
              </div>
              <ul className="ingredients-list">
                {ingredients.map(eachItem => (
                  <li key={eachItem.name}>
                    <p className="para">{name}</p>
                    <p className="para">{quantity}</p>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="trigger-button"
              onClick={() => close()}
            >
              Close
            </button>
          </>
        )}
      </Popup>
    </div>
  )
}
export default IngredientModal
