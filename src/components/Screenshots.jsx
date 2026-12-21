import image2 from '../assets/02_add_test.png'
import image3 from '../assets/03_test_details.png'
import image4 from '../assets/04_teachers_tab.png'
import image6 from '../assets/06_review.png'
import '../css/Screenshots.css'
const screenshots = [
    {img: image2, caption: 'Добавяне на тест', alt: 'unavaliable add test image' },
    {img: image3, caption: 'Информация за тест', alt: 'unavaliable test details image'},
    {img: image4, caption: 'Информация за учители', alt: 'unavalibale teachers tab image'},
    {img: image6, caption: 'Ревюта', alt: 'unavaliable review image'}
];
function Screenshots(){
    return(
        <section id="screens">
            <h2>Как изглежда</h2>
            {screenshots.map((scr) => 
             (<figure key={scr.caption}> 
                <img src={scr.img} alt={scr.alt} />
                <figcaption>{scr.caption}</figcaption>        
            </figure>))}

        </section>



    );
}
export default Screenshots;