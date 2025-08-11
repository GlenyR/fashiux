import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductComponent from './ProductComponent';
import { setProducts } from '../redux/actions/productActions';

const ProductList = () => {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.product.products || []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('https://fakestoreapi.com/products');
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                dispatch(setProducts(data));
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };
        fetchProducts();
    }, [dispatch]);

    return (
        <div className="ui grid container" style={{ marginTop: '6rem' }}>
            <div className="ui four column stackable grid">
                {products.map((p) => (
                    <div className="column" key={p.id}>
                        <ProductComponent product={p} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
