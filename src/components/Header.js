import Logo from '../assets/Logo.png';

export const Header = () => {
  return (
    <header>
        <div className="logo">
            <img src={Logo} alt="Logo" />
            <span>Tarefamigo</span>
        </div>
        <div className='themeselector'>
          <span className='light'></span>
          <span className='dark'></span>
        </div>
    </header>
  )
}
