import { useState } from "react";
function FaqItem(props){
    const [isOpen, setIsOpen] = useState(false);
return(
    <div className="faq-item">
    <button className="faq-question" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>{props.question}</button>
    {isOpen && <p className="faq-answer">{props.answer}</p>}
    </div>

)
}
export default FaqItem;