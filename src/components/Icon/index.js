import './index.css'

function Icon(props) {
  const {iconDetails, onChangeActiveType} = props
  const {imageUrl, name, id} = iconDetails

  const changeVegType = () => {
    onChangeActiveType(id)
  }
  return (
    <li>
      <button className="icon-button" type="button" onClick={changeVegType}>
        <img src={imageUrl} alt={name} className="icon-image" />
      </button>
    </li>
  )
}
export default Icon
