import {Link} from "react-router-dom";
import {items} from "../data/items";

function Home(){
    return(
        <div className="home">
            <div className="hero">
                 <h1 className="hero-title">Welcome to My Food Collection</h1>
                 <p className="hero-text">A small collection of the foods I love, with prices and spice levels.</p>
                 <div className="hero-count">
                    <div className="hero-count-number">{items.length}</div>
                    <div className="hero-count-label">Items in my collection</div>
                 </div>

                 <Link to ="/items" className="hero-btn">
                 Browse the collection
                 </Link>
            </div>
        </div>
    );
}

export default Home;