import {Link} from "react-router-dom";

function ItemCard({item}){
    return (
        <div className="card">
            <div className="card-category">{item.category}</div>
            <h3 className="card-title">{item.name}</h3>
            <div className ="card-info">
                <div>
                    <div className="card-info-label">Price</div>
                    <div className="card-price">{item.price} Tk</div>
                </div>
            <div>
                <div className="card-info-label">Spice</div>
                 <div className="card-spice">{item.spiceLevel}</div>
            </div>
            </div>
            <Link to={`/items/${item.id}`} className="card-link">View Details</Link>
        </div>
    );
}

export default ItemCard;