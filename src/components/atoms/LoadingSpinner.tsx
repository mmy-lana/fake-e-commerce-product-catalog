import React from 'react';
import { Spin, Flex } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import type { BaseComponentProps } from '../../types/common';

interface LoadingSpinnerProps extends BaseComponentProps {
  tip?: string;
  size?: 'small' | 'default' | 'large';
  fullPage?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  tip = 'Loading products...',
  size = 'large',
  fullPage = false,
  className,
  style,
}) => {
  const antIcon = <LoadingOutlined style={{ fontSize: size === 'large' ? 36 : 24 }} spin />;

  const content = (
    <Spin indicator={antIcon} description={tip} size={size}>
      <div style={{ padding: 24 }} />
    </Spin>
  );

  if (fullPage) {
    return (
      <Flex
        justify="center"
        align="center"
        style={{ minHeight: '60vh', width: '100%', ...style }}
        className={className}
        role="status"
        aria-live="polite"
      >
        {content}
      </Flex>
    );
  }

  return (
    <Flex
      justify="center"
      align="center"
      style={{ padding: '20px 0', width: '100%', ...style }}
      className={className}
      role="status"
      aria-live="polite"
    >
      {content}
    </Flex>
  );
};