import React from 'react';
import { Input } from 'antd';
import type { BaseComponentProps } from '../../types/common';

const { Search } = Input;

interface SearchBarProps extends BaseComponentProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  loading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search products by title...',
  loading = false,
  className,
  style,
}) => {
  return (
    <Search
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onSearch={(val) => onChange(val)}
      allowClear
      loading={loading}
      className={className}
      style={{ maxWidth: 400, width: '100%', ...style }}
      aria-label="Search products"
    />
  );
};