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

  const parseDescriptionSpecs = (desc: string): string[] => {
    if (!desc) return [];
    const normalized = desc.replace(/\s*\|\s*/g, '. ');
    return normalized
      .split(/(?<!\d)\.(?!\d)\s+|\n+/)
      .map((s) => s.trim().replace(/\.$/, ''))
      .filter((s) => s.length > 0);
  };

  const formattedSentences = parseDescriptionSpecs(product.description);

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width={720}
      centered
      destroyOnHidden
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
            borderRadius: 12,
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
              <Text type="secondary">({product.rating.count} customer reviews)</Text>
            </Flex>

            <Title level={3} style={{ color: '#1677ff', marginTop: 0, marginBottom: 16 }}>
              {formatCurrency(product.price)}
            </Title>

            <Divider style={{ margin: '12px 0' }} />

            <div
              style={{
                backgroundColor: '#f8fafc',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                maxHeight: '200px',
                overflowY: 'auto',
              }}
            >
              <Text strong style={{ display: 'block', marginBottom: 8, color: '#334155' }}>
                Product Specifications:
              </Text>
              {formattedSentences.length > 1 ? (
                <ul style={{ paddingLeft: '20px', margin: 0, color: '#475569', fontSize: '14px', lineHeight: '1.6' }}>
                  {formattedSentences.map((sentence, idx) => (
                    <li key={idx} style={{ marginBottom: 6 }}>
                      {sentence}
                    </li>
                  ))}
                </ul>
              ) : (
                <Paragraph style={{ color: '#475569', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
                  {product.description}
                </Paragraph>
              )}
            </div>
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