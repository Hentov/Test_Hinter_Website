import logo from '../assets/logo.png'
import '../css/titlePage.css'
import { Link } from 'react-router'
function TitlePage() {
    return (
        <header>
            <Link to="/" className='Logo_link'>
                <img className='Logo_img' src={logo} alt="logo" />
            </Link>
            <h1 className='Header_Title'>
                <Link to="/" className='Header_Title_link'>Test Hinter</Link>
            </h1>
            <Link to="/download" className='Download_btn'>Изтегли</Link>

        </header>
    )
}
export default TitlePage;
