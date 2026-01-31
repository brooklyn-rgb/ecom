// components/shared/UI/LoadingSkeleton.tsx
"use client";
import { ReactNode } from 'react';

type SkeletonType = 
  | 'banner' 
  | 'carousel' 
  | 'grid' 
  | 'product-grid' 
  | 'product-card'
  | 'product-detail'
  | 'cart-item'
  | 'checkout-form'
  | 'order-summary'
  | 'dashboard-card'
  | 'table-row'
  | 'category-card'
  | 'text'
  | 'image'
  | 'button';

interface LoadingSkeletonProps {
  type: SkeletonType;
  count?: number;
  className?: string;
  variant?: 'default' | 'compact' | 'detailed';
  showText?: boolean;
  textLines?: number;
}

export default function LoadingSkeleton({ 
  type, 
  count = 1, 
  className = '',
  variant = 'default',
  showText = true,
  textLines = 3
}: LoadingSkeletonProps) {
  
  // Base skeleton with pulse animation
  const SkeletonBase = ({ children, width = '100%', height = '100%', rounded = 'rounded' }: { 
    children?: ReactNode, 
    width?: string | number, 
    height?: string | number,
    rounded?: string,
    className?: string; 
  }) => (
    <div 
      className={`bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse ${rounded} ${className}`}
      style={{ 
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        backgroundSize: '200% 100%',
        animation: 'pulse 1.5s ease-in-out infinite'
      }}
    >
      {children}
    </div>
  );

 // Text line skeleton
const TextLine = ({ 
  width = '100%', 
  height = 16, 
  className = "" // 1. Destructure className
}: { 
  width?: string | number; 
  height?: number; 
  className?: string; // 2. Add to type definition
}) => (
  <SkeletonBase 
    width={width} 
    height={height} 
    rounded="rounded-md" 
    className={className} // 3. Pass it down to SkeletonBase
  />
);

  // Product card skeleton
  const ProductCardSkeleton = () => (
    <div className="border rounded-lg overflow-hidden">
      <div className="p-4">
        {/* Image */}
        <SkeletonBase height={160} rounded="rounded-lg" />
        
        {/* Content */}
        <div className="mt-4 space-y-2">
          {showText && (
            <>
              <TextLine width="80%" />
              <TextLine width="60%" height={12} />
            </>
          )}
          
          <div className="flex justify-between items-center mt-4">
            <SkeletonBase width={80} height={24} rounded="rounded-md" />
            <SkeletonBase width={60} height={20} rounded="rounded-full" />
          </div>
          
          {variant === 'detailed' && (
            <div className="space-y-1 mt-3">
              <TextLine width="90%" height={12} />
              <TextLine width="70%" height={12} />
            </div>
          )}
          
          <div className="mt-4">
            <SkeletonBase height={40} rounded="rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );

  // Category card skeleton
  const CategoryCardSkeleton = () => (
    <div className="text-center">
      <SkeletonBase 
        width={80} 
        height={80} 
        rounded="rounded-full"
        className="mx-auto"
      />
      <div className="mt-3">
        <TextLine width={80} height={16} className="mx-auto" />
        {variant === 'detailed' && (
          <TextLine width={60} height={12} className="mx-auto mt-1" />
        )}
      </div>
    </div>
  );

  // Cart item skeleton
  const CartItemSkeleton = () => (
    <div className="flex gap-4 p-4 border rounded-lg">
      <SkeletonBase width={80} height={80} rounded="rounded-lg" />
      <div className="flex-1 space-y-2">
        <TextLine width="70%" />
        <TextLine width="40%" height={12} />
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center gap-2">
            <SkeletonBase width={24} height={24} rounded="rounded" />
            <SkeletonBase width={30} height={20} rounded="rounded" />
            <SkeletonBase width={24} height={24} rounded="rounded" />
          </div>
          <SkeletonBase width={80} height={24} rounded="rounded-md" />
        </div>
      </div>
    </div>
  );

  // Table row skeleton
  const TableRowSkeleton = () => (
    <tr>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <SkeletonBase width={40} height={40} rounded="rounded" />
          <div className="space-y-1">
            <TextLine width={120} />
            <TextLine width={80} height={12} />
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <TextLine width={80} />
      </td>
      <td className="px-6 py-4">
        <TextLine width={60} />
      </td>
      <td className="px-6 py-4">
        <SkeletonBase width={80} height={24} rounded="rounded-full" />
      </td>
      <td className="px-6 py-4">
        <div className="flex gap-2">
          <SkeletonBase width={32} height={32} rounded="rounded" />
          <SkeletonBase width={32} height={32} rounded="rounded" />
        </div>
      </td>
    </tr>
  );

  // Dashboard card skeleton
  const DashboardCardSkeleton = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <TextLine width={120} height={12} />
          <SkeletonBase width={80} height={32} rounded="rounded-md" />
        </div>
        <SkeletonBase width={48} height={48} rounded="rounded-full" />
      </div>
      {variant === 'detailed' && (
        <div className="mt-4">
          <TextLine width={100} height={12} />
        </div>
      )}
    </div>
  );

  // Checkout form skeleton
  const CheckoutFormSkeleton = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <TextLine width={160} />
        <div className="grid md:grid-cols-2 gap-4">
          <SkeletonBase height={56} rounded="rounded-lg" />
          <SkeletonBase height={56} rounded="rounded-lg" />
        </div>
        <SkeletonBase height={56} rounded="rounded-lg" />
        <div className="grid md:grid-cols-3 gap-4">
          <SkeletonBase height={56} rounded="rounded-lg" />
          <SkeletonBase height={56} rounded="rounded-lg" />
          <SkeletonBase height={56} rounded="rounded-lg" />
        </div>
      </div>
    </div>
  );

  // Product detail skeleton
  const ProductDetailSkeleton = () => (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <SkeletonBase height={400} rounded="rounded-lg" />
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBase key={i} height={80} rounded="rounded" />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <TextLine width="80%" />
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <TextLine key={i} width={`${60 + i * 10}%`} height={16} />
          ))}
        </div>
        <div className="flex items-center gap-4">
          <SkeletonBase width={120} height={48} rounded="rounded-lg" />
          <SkeletonBase width={120} height={48} rounded="rounded-lg" />
        </div>
        <div className="space-y-3 pt-6 border-t">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <SkeletonBase width={24} height={24} rounded="rounded" />
              <TextLine width={160} height={16} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Order summary skeleton
  const OrderSummarySkeleton = () => (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex justify-between">
          <TextLine width={80} />
          <TextLine width={60} />
        </div>
      ))}
      <div className="border-t pt-4">
        <div className="flex justify-between">
          <TextLine width={60} height={24} />
          <TextLine width={80} height={24} />
        </div>
      </div>
      <SkeletonBase height={48} rounded="rounded-lg" />
    </div>
  );

  // Render based on type
  const renderSkeleton = () => {
    switch (type) {
      case 'banner':
        return <SkeletonBase height={500} rounded="rounded-xl" />;
      
      case 'carousel':
        return <SkeletonBase height={400} rounded="rounded-xl" />;
      
      case 'grid':
        return (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: count }).map((_, i) => (
              <SkeletonBase key={i} height={120} rounded="rounded-lg" />
            ))}
          </div>
        );
      
      case 'product-grid':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        );
      
      case 'product-card':
        return <ProductCardSkeleton />;
      
      case 'category-card':
        return (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, i) => (
              <CategoryCardSkeleton key={i} />
            ))}
          </div>
        );
      
      case 'product-detail':
        return <ProductDetailSkeleton />;
      
      case 'cart-item':
        return (
          <div className="space-y-4">
            {Array.from({ length: count }).map((_, i) => (
              <CartItemSkeleton key={i} />
            ))}
          </div>
        );
      
      case 'checkout-form':
        return <CheckoutFormSkeleton />;
      
      case 'order-summary':
        return <OrderSummarySkeleton />;
      
      case 'dashboard-card':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, i) => (
              <DashboardCardSkeleton key={i} />
            ))}
          </div>
        );
      
      case 'table-row':
        return (
          <tbody>
            {Array.from({ length: count }).map((_, i) => (
              <TableRowSkeleton key={i} />
            ))}
          </tbody>
        );
      
      case 'text':
        return (
          <div className="space-y-2">
            {Array.from({ length: textLines }).map((_, i) => (
              <TextLine 
                key={i} 
                width={`${80 + (i * 5)}%`} 
                height={variant === 'compact' ? 14 : 16}
              />
            ))}
          </div>
        );
      
      case 'image':
        return (
          <div className="space-y-2">
            {Array.from({ length: count }).map((_, i) => (
              <SkeletonBase 
                key={i} 
                height={variant === 'compact' ? 120 : 200} 
                rounded="rounded-lg"
              />
            ))}
          </div>
        );
      
      case 'button':
        return (
          <div className="flex gap-2">
            {Array.from({ length: count }).map((_, i) => (
              <SkeletonBase 
                key={i} 
                width={variant === 'compact' ? 80 : 120} 
                height={40} 
                rounded="rounded-lg"
              />
            ))}
          </div>
        );
      
      default:
        return <SkeletonBase />;
    }
  };

  return (
    <div className="skeleton-container" aria-live="polite" aria-busy="true">
      {renderSkeleton()}
      
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            background-position: 200% 0;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          background: linear-gradient(
            90deg,
            var(--tw-gradient-from) 25%,
            var(--tw-gradient-via) 50%,
            var(--tw-gradient-from) 75%
          );
          background-size: 200% 100%;
        }
        
        .skeleton-container {
          pointer-events: none;
          user-select: none;
        }
        
        .skeleton-container * {
          color: transparent !important;
          border-color: transparent !important;
        }
      `}</style>
    </div>
  );
}

// Loading overlay component
export function LoadingOverlay({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">{message}</p>
    </div>
    </div>
  );
}

// Loading spinner component
export function LoadingSpinner({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg', className?: string }) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  return (
    <div className={`inline-block animate-spin rounded-full border-b-2 border-blue-600 ${sizeClasses[size]} ${className}`}>
      <span className="sr-only">Loading...</span>
    </div>
  );
}

// Shimmer effect component
export function ShimmerEffect({ width = '100%', height = '100%', rounded = true }: { 
  width?: string | number, 
  height?: string | number,
  rounded?: boolean 
}) {
  return (
    <div 
      className={`relative overflow-hidden bg-gray-200 ${rounded ? 'rounded' : ''}`}
      style={{ 
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height 
      }}
    >
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200" />
    </div>
  );
}