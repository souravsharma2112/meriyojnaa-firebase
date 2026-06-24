import style from './logo.module.css'
import logo from '../../../assets/image/ai.png'

const Logo = () => {
  return (
    <>
       <div className={`logo ${style.logo} flex gap-1 items-center`}>
            <img src={logo} alt="" />
            <div className={`${style.logoname} flex flex-col`}>
            <span>meri<span>Yojnna</span></span>
            <span>make decision true</span>
            </div>
        </div>
    </>
  )
}

export default Logo
