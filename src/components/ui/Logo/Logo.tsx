import style from './logo.module.css'
import logo from '../../../assets/image/ai.png'

type LogoProps = {
  collapsed?: boolean;
};

const Logo = ({ collapsed = false }: LogoProps) => {
  return (
    <div className={`logo ${style.logo} flex items-center gap-1 overflow-hidden ${collapsed ? 'w-[56px] justify-center py-2' : 'w-full max-w-[310px]'}`}>
      <img src={logo} alt="" style={{ width: collapsed ? '40px' : '100px', height: collapsed ? '40px' : 'auto' }} />
      {!collapsed && (
        <div className={`${style.logoname} flex flex-col`}>
          <span>meri<span>Yojnna</span></span>
          <span>make decision true</span>
        </div>
      )}
    </div>
  )
}

export default Logo
