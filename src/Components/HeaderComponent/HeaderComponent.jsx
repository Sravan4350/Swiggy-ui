import './HeaderComponent.css'
const HeaderComponent = () => {
  return (
    <div className='nav-bar'>
      <div>
        <img className="logo-image" src="https://www.shutterstock.com/image-vector/fresh-food-typography-logo-design-260nw-2179101939.jpg" alt="logo-image" />
      </div>
      <div className='nav-items'>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  )
}
export default HeaderComponent