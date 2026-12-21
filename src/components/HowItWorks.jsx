import Step from './Step'
import '../css/HowItWorks.css'
const steps = [
    {
        number: '1',
        title: 'Регистрирай се',
        text: 'Изтегли приложението и създай профил с име, училище и клас.'
    },

    {
        number: '2',
        title: 'Изчакай одобрение',
        text: 'Администратор проверява, че си ученик, и одобрява профила ти.'
    },

    {
        number: '3',
        title: 'Споделяй и намирай',
        text: 'Влез, качвай контролни, пиши мнения и следи календара на класа.'
    }
];
function HowItWorks(){
    return(
        <section id="how">
        <h2>Как работи</h2>
        {steps.map((s) => (<Step key={s.number} number={s.number} title={s.title} text={s.text}/>))}
        </section>


    );
}
export default HowItWorks;
