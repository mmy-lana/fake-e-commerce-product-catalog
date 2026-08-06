import React from 'react';
import { Modal, Typography, Tag, Rate, Flex, Divider, Badge } from 'antd';
import type { Product } from '../types';
import { formatCurrency } from '../../../utils/formatCurrency';

const { Title, Paragraph, Text } = Typography;

interface ProductDetailModalProps {
  product: Product | null;
  visible: boolean;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  visible,
  onClose,
}) => {
  if (!product) return null;

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width={720}
      centered
      destroyOnClose
    >
      <Flex gap="large" vertical={false} style={{ padding: '12px 0' }} wrap="wrap">
        <div
          style={{
            flex: '1 1 280px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            padding: '24px',
            borderRadius: 8,
            border: '1px solid #f0f0f0',
            minHeight: 300,
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: 280, maxWidth: '100%', objectFit: 'contain' }}
          />
        </div>

        <Flex vertical justify="space-between" style={{ flex: '1 1 320px' }}>
          <div>
            <Tag color="blue" style={{ textTransform: 'capitalize', marginBottom: 8 }}>
              {product.category}
            </Tag>
            <Title level={4} style={{ marginTop: 0, marginBottom: 12 }}>
              {product.title}
            </Title>

            <Flex align="center" gap="small" style={{ marginBottom: 16 }}>
              <Rate disabled allowHalf defaultValue={product.rating.rate} />
              <Text strong>{product.rating.rate}</Text>
              <Text type="secondary">({product.rating.count} reviews)</Text>
            </Flex>

            <Title level={3} style={{ color: '#1677ff', marginTop: 0, marginBottom: 16 }}>
              {formatCurrency(product.price)}
            </Title>

            <Divider style={{ margin: '12px 0' }} />

            <Paragraph type="secondary" style={{ lineHeight: '1.6' }}>
              {product.description}
            </Paragraph>
          </div>

          <div>
            <Divider style={{ margin: '12px 0' }} />
            <Flex align="center" justify="space-between">
              <Badge status="success" text="In Stock (Catalog Mode)" />
              <Text type="secondary" style={{ fontSize: 12 }}>
                SKU: FAKESTORE-{product.id}
              </Text>
            </Flex>
          </div>
        </Flex>
      </Flex>
    </Modal>
  );
};