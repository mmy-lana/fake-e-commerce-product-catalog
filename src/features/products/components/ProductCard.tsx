import React from 'react';
import { Card, Tag, Rate, Typography, Button, Flex } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import type { Product } from '../types';
import { formatCurrency } from '../../../utils/formatCurrency';
import type { BaseComponentProps } from '../../../types/common';

const { Title, Text } = Typography;

interface ProductCardProps extends BaseComponentProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  className,
  style,
}) => {
  return (
    <Card
      hoverable
      onClick={() => onViewDetails(product)}
      className={className}
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid #f0f0f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        cursor: 'pointer',
        ...style,
      }}
      styles={{
        body: {
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px',
        },
      }}
      cover={
        <div
          style={{
            height: 220,
            padding: '20px',
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid #fafafa',
          }}
        >
          <img
            alt={product.title}
            src={product.image}
            style={{
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease',
            }}
          />
        </div>
      }
    >
      <Flex vertical justify="space-between" style={{ height: '100%' }}>
        <div>
          <Tag color="blue" style={{ marginBottom: 8, textTransform: 'capitalize' }}>
            {product.category}
          </Tag>
          <Title
            level={5}
            ellipsis={{ rows: 2 }}
            style={{ marginBottom: 8, marginTop: 4, minHeight: 44, fontSize: '15px' }}
          >
            {product.title}
          </Title>
        </div>

        <div>
          <Flex align="center" gap="small" style={{ marginBottom: 12 }}>
            <Rate disabled allowHalf defaultValue={product.rating.rate} style={{ fontSize: 13 }} />
            <Text type="secondary" style={{ fontSize: 12 }}>
              ({product.rating.count})
            </Text>
          </Flex>

          <Flex align="center" justify="space-between" style={{ marginTop: 'auto' }}>
            <Text strong style={{ fontSize: '18px', color: '#1677ff' }}>
              {formatCurrency(product.price)}
            </Text>
            <Button
              type="primary"
              ghost
              icon={<EyeOutlined />}
              onClick={() => onViewDetails(product)}
              size="middle"
            >
              Details
            </Button>
          </Flex>
        </div>
      </Flex>
    </Card>
  );
};