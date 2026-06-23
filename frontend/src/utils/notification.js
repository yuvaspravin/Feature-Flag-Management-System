import { notification } from 'antd';

/**
 * Toast Notification Service
 * Wraps Ant Design's notification alerts into reusable helper blocks.
 */
export const toast = {
  success: (message, description = '') => {
    notification.success({
      message,
      description,
      placement: 'topRight',
      duration: 3.5,
    });
  },
  error: (message, description = '') => {
    notification.error({
      message,
      description,
      placement: 'topRight',
      duration: 4.5,
    });
  },
  warning: (message, description = '') => {
    notification.warning({
      message,
      description,
      placement: 'topRight',
      duration: 3.5,
    });
  },
  info: (message, description = '') => {
    notification.info({
      message,
      description,
      placement: 'topRight',
      duration: 3.5,
    });
  }
};

export default toast;
