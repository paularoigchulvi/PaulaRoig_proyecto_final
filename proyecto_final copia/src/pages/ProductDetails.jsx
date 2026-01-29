
import {useParams} from 'react-router-dom';
import './ProductDetails.css';
import {items} from '../data/items.js';

function ProductDetails(){
    const {id}= useParams();
    const producto = items.find((item) => item.id == id)
    return(
        <>
        <h1>{producto.name}</h1>
        <p className='precio'>{producto.price}€ por noche</p>
        </>
    )
}

export default ProductDetails;