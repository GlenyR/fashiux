import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProductDetail = () => {
    const { id } = useParams();
    const { products = [], selectedProduct } = useSelector((state) => state.product || {});

    // Try selectedProduct first, fallback to list lookup by id
    const product = selectedProduct || products.find((p) => String(p.id) === String(id));

    if (!product) {
        return (
            <div className="ui container" style={{ marginTop: '6rem' }}>
                <div className="ui active inline loader"></div>
                <span style={{ marginLeft: 8 }}>Loading product...</span>
            </div>
        );
    }

    return (
        <div className="ui container" style={{ marginTop: '6rem' }}>
            <div className="ui card">
                <div className="content">
                    <div className="header">{product.title}</div>
                    <div className="meta">{product.category}</div>
                    {product.description && (
                        <div className="description">{product.description}</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
