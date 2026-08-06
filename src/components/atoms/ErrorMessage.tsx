import React from 'react';
import { Alert, Button, Flex } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import type { BaseComponentProps } from '../../types/common';

interface ErrorMessageProps extends BaseComponentProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  type?: 'error' | 'warning' | 'info';
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'Something went wrong',
  message,
  onRetry,
  type = 'error',
  className,
  style,
}) => {
  return (
    <Alert
      message={title}
      description={
        <Flex vertical gap="small" align="start" style={{ marginTop: 8 }}>
          <span>{message}</span>
          {onRetry && (
            <Button
              type="primary"
              danger={type === 'error'}
              icon={<ReloadOutlined />}
              onClick={onRetry}
              size="small"
              style={{ marginTop: 4 }}
            >
              Retry
            </Button>
          )}
        </Flex>
      }
      type={type}
      showIcon
      className={className}
      style={{ width: '100%', margin: '16px 0', borderRadius: 8, ...style }}
      role="alert"
    />
  );
};