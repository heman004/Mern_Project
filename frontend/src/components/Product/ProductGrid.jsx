import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ 
  products, 
  allProducts,
  hasMoreProducts, 
  onShowMore, 
  onAutoOrder, 
  onAddToCart,
  loading = false
}) => {
  if (loading) {
    return (
      <div className="products-container">
        <div className="loading-products">
          <div className="loading-spinner"></div>
          <p>Loading fresh products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-container">
      <div className="section-header">
        <h2 className="section-title">
          Cheapest Items ({allProducts.length} found)
        </h2>
        <div className="visible-count">
          Showing {products.length} of {allProducts.length} items
        </div>
      </div>
      
      {products.length === 0 ? (
        <div className="no-products">
          <div className="no-products-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try changing your search or filters</p>
          <button 
            onClick={() => window.location.reload()} 
            className="refresh-btn-modern"
            style={{ marginTop: '1rem' }}
          >
            🔄 Reload Page
          </button>
        </div>
      ) : (
        <>
          <div className="products-grid">
            {products.map((product, index) => (
              <ProductCard
                key={`${product.id}-${product.shopId}-${index}`}
                product={product}
                onAutoOrder={onAutoOrder}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          {hasMoreProducts && (
            <div className="show-more-container">
              <button 
                className="show-more-btn"
                onClick={onShowMore}
              >
                📦 Load More Products (+20)
              </button>
            </div>
          )}

          {!hasMoreProducts && allProducts.length > 0 && (
            <div className="all-loaded-message">
              🎉 All {allProducts.length} products loaded!
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductGrid;