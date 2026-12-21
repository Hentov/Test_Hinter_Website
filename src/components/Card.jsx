function Card(props){
    return(
    <div className="feature-card">
        <h2>{props.title}</h2>
        <p>{props.text}</p>
   </div>
    );
}
export default Card;