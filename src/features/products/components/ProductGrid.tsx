import React from 'react';
import { Row, Col, Empty } from 'antd';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import { LoadingSpinner } from '../../../components/atoms/LoadingSpinner';
import { ErrorMessage } from '../../../components/atoms/ErrorMessage';
import type { BaseComponentProps } from '../../../types/common';

interface ProductGridProps extends BaseComponentProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading,
  error,
  onRetry,
  onSelectProduct,
  className,
  style,
}) => {
  if (loading) {
    return <LoadingSpinner tip="Fetching product catalog..." fullPage />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (products.length === 0) {
    return (
      <Empty
        description="No products found matching your search or filter criteria."
        style={{ margin: '60px 0' }}
      />
    );
  }

  return (
    <div className={className} style={{ width: '100%', ...style }}>
      <Row gutter={[24, 24]}>
        {products.map((product) => (
          <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
            <ProductCard product={product} onViewDetails={onSelectProduct} />
          </Col>
        ))}
      </Row>
    </div>
  );
};