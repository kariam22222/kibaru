import React from 'react';
import Icon from '../AppIcon';

const PaymentStatusTracker = ({ payment }) => {
  if (!payment) return null;

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return {
          icon: 'Clock',
          color: 'var(--color-warning)',
          label: 'Payment Pending',
          description: 'Waiting for M-Pesa confirmation',
        };
      case 'processing':
        return {
          icon: 'Loader',
          color: 'var(--color-primary)',
          label: 'Processing Payment',
          description: 'Your payment is being processed',
        };
      case 'completed':
        return {
          icon: 'CheckCircle',
          color: 'var(--color-success)',
          label: 'Payment Successful',
          description: 'Payment completed successfully',
        };
      case 'failed':
        return {
          icon: 'XCircle',
          color: 'var(--color-error)',
          label: 'Payment Failed',
          description: 'Please try again or contact support',
        };
      default:
        return {
          icon: 'CreditCard',
          color: 'var(--color-foreground)',
          label: 'Payment Required',
          description: 'Complete payment to proceed',
        };
    }
  };

  const statusInfo = getStatusInfo(payment?.status);

  return (
    <div className={`payment-status ${payment?.status}`}>
      <div className="flex items-center gap-3">
        <Icon name={statusInfo?.icon} size={20} color={statusInfo?.color} />
        <div className="flex-1">
          <p className="font-medium text-foreground">{statusInfo?.label}</p>
          <p className="text-xs text-muted-foreground font-caption">{statusInfo?.description}</p>
        </div>
        {payment?.amount && (
          <span className="font-data font-medium text-foreground">
            KSh {payment?.amount?.toLocaleString()}
          </span>
        )}
      </div>
      {payment?.transactionId && (
        <div className="mt-2 pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground font-caption">
            Transaction ID: <span className="font-data">{payment?.transactionId}</span>
          </p>
        </div>
      )}
      {payment?.status === 'failed' && (
        <button
          onClick={() => console.log('Retry payment')}
          className="mt-3 w-full px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors text-sm"
        >
          Retry Payment
        </button>
      )}
    </div>
  );
};

export default PaymentStatusTracker;