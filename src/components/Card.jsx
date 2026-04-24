function Card({title,img,info,oldPrice,newPrice}){
    const arr =  info.map(i=> <li>{i}</li>);
    return (
    <>
        <div className="card">
            <h2>{title}</h2>
            <div className = 'img-container'>
                <img src = {img} />
            </div>
            <p className='card-info'>{arr}</p>
            <div className="card-bottom">
                <span><sup>Rs.</sup><del>{oldPrice}</del></span>&nbsp;&nbsp;
                <span><sup>Rs.</sup>{newPrice}</span>
            </div>
        </div>
    </>
    )
    
}

export default Card;