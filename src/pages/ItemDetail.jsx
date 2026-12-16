import { useParams, Link } from "react-router-dom";
import{items} from "../data/items";

function ItemDetail(){
    const {id} = useParams();
    const item = items.find((i) => i.id === Number(id));

    if(!item){
        return (
            <div className="details-empty-card">
                <h1>Item not found</h1>
                <Link to = "/items" className="back-btn">Back to list</Link>
            </div>
        );
    }


    return (
         <div className="detail-card">
            <img src={item.image} alt={item.name} className="detail-image" />
            <h1 className="detail-title">{item.name}</h1>
            <div className="detail-category">Category: {item.category}</div>

            <div className="detail-grid">
                <div className="detail-box">
                    <div className="detail-label">Price</div>
                    <div className="detail-value">{item.price}</div>
                </div>

                <div className="detail-box">
                    <div className="detail-label">Spice Level</div>
                    <div className="detail-value">{item.spiceLevel}</div>
                </div>
            </div>
            <Link to = "/items" className="back-btn">Back to list</Link>
        </div>
        );
}
export default ItemDetail;