import './index.css'

function DishCardRemove(props) {
  const {removeDetails, onClickRemoveItem} = props
  const {description, name, image, type, id} = removeDetails
  const mealTypeImage =
    type === 'VEG'
      ? 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Veg_symbol.svg/1024px-Veg_symbol.svg.png'
      : 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Non_veg_symbol.svg/2048px-Non_veg_symbol.svg.png'

  const clickToRemove = () => {
    onClickRemoveItem(id)
  }

  return (
    <li className="list-item">
      <div className="first">
        <div className="name-container">
          <h1 className="name">{name}</h1>
          <img src={mealTypeImage} alt={type} className="type" />
        </div>
        <p className="description">{description}</p>
        <button className="button" type="button">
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
        <button className="add-button" type="button" onClick={clickToRemove}>
          Remove
        </button>
      </div>
    </li>
  )
}
export default DishCardRemove
