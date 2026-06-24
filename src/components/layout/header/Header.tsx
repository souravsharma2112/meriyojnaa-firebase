import hamburger from "../../../assets/image/menu-button.png"
interface HeaderProps{
    toggleSideBar : () => void
}

const Header = ({toggleSideBar}: HeaderProps) => {
  return (
    <div className="header flex items-center justify-between">
        <button onClick={toggleSideBar} className="text-white hamburger-btn">
          <img src={hamburger} alt="" />
        </button>
        <div className="container-2">
        <h1>21 December, 2025</h1>

        </div>
    </div>
  )
}

export default Header
