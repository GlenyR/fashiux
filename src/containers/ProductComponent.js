import React from "react";
import { Link } from "react-router-dom";

const ProductComponent = ({ product }) => {
    if (!product) return null;
    return (
        <div className="ui link cards">
            <div className="card">
                <div className="image">
                    {/* <img src={product.image} alt={product.title} /> */}
                </div>
                <div className="content">
                    <Link to={`/product/${product.id}`} className="header">
                        {product.title}
                    </Link>
                    <div className="meta">{product.category}</div>
                </div>
            </div>
        </div>
    );
};

export default ProductComponent;
