import image from '../assets/01_tests_tab.png'
import '../css/Hero.css'
import { Link } from 'react-router'
function Hero(){

return(
<main>
    <h1 className='h1_style'>Лесно преписване на тестове!</h1>
    <p className='p_style'>
    Всички контролни, отговори и мнения за учители – на едно място, споделени от ученици като теб.
    </p>
    <div className='button_div'>
    <Link to="/download" className='main_button'>Изтегли</Link>
    <a href="#how" className='open_window_btn'>Как работи</a>
    </div>
    <img src={image} alt="website_image" className='main_img'/>
</main>

)
}
export default Hero;