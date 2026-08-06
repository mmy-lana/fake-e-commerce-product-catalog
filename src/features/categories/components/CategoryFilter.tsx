import React from 'react';
import { Select, Space, Typography } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import type { BaseComponentProps } from '../../../types/common';

const { Text } = Typography;

interface CategoryFilterProps extends BaseComponentProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  loading?: boolean;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  loading = false,
  className,
  style,
}) => {
  const options = [
    { label: 'All Categories', value: 'all' },
    ...categories.map((cat) => ({
      label: cat.charAt(0).toUpperCase() + cat.slice(1),
      value: cat,
    })),
  ];

  return (
    <Space className={className} style={{ ...style }}>
      <Text strong style={{ fontSize: '14px', color: '#595959' }}>
        <FilterOutlined style={{ marginRight: 6 }} />
        Category:
      </Text>
      <Select
        value={selectedCategory || 'all'}
        onChange={onSelectCategory}
        options={options}
        loading={loading}
        disabled={loading}
        style={{ minWidth: 180 }}
        aria-label="Filter by category"
      />
    </Space>
  );
};