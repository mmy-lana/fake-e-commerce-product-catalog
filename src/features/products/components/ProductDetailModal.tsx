import React from 'react';
import { Modal, Typography, Tag, Rate, Flex, Divider, Badge } from 'antd';
import type { Product } from '../types';
import { formatCurrency } from '../../../utils/formatCurrency';

const { Title, Paragraph, Text } = Typography;

// Local inline placeholder shown when a product image fails to load (UI-001).
const IMAGE_FALLBACK =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><rect x='1' y='1' width='158' height='158' rx='12' fill='%23fafafa' stroke='%23e5e7eb'/><g fill='none' stroke='%239ca3af' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'><rect x='52' y='48' width='56' height='44' rx='4'/><circle cx='66' cy='62' r='4'/><path d='M108 84l-16-14-28 26'/></g><text x='80' y='122' text-anchor='middle' font-family='sans-serif' font-size='13' fill='%239ca3af'>Image unavailable</text></svg>";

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
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = IMAGE_FALLBACK;
            }}
            style={{ maxHeight: 280, maxWidth: '100%', objectFit: 'contain' }}
          />
        </div>

        <Flex vertical justify="space-between" style={{ flex: '1 1 320px' }}>
          <div>
            <Tag color="blue" style={{ textTransform: 'capitalize', marginBottom: 8 }}>
              {product.category}
            </Tag>
            <Title level={3} style={{ marginTop: 0, marginBottom: 12 }}>
              {product.title}
            </Title>

            <Flex align="center" gap="small" style={{ marginBottom: 16 }}>
              <Rate disabled allowHalf defaultValue={product.rating.rate} />
              <Text strong>{product.rating.rate}</Text>
              <Text type="secondary">({product.rating.count} ratings)</Text>
            </Flex>

            <Text
              strong
              style={{ color: '#1677ff', fontSize: '24px', lineHeight: 1.4, display: 'block', marginTop: 0, marginBottom: 16 }}
            >
              {formatCurrency(product.price)}
            </Text>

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
                Description:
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
              <Badge status="success" text="In Stock (sample data)" />
              <Text type="secondary" style={{ fontSize: 12 }}>
                SKU: FAKESTORE-{product.id} (sample)
              </Text>
            </Flex>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 4 }}>
              Stock status and SKU are sample data; the source API does not provide them.
            </Text>
          </div>
        </Flex>
      </Flex>
    </Modal>
  );
};