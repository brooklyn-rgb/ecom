// components/Product/ProductSpecifications.tsx
'use client';

import { Product } from '@/types/product';
import { Package, Scale, Palette, Calendar } from 'lucide-react';

interface ProductSpecificationsProps {
  product: Product;
}

export const ProductSpecifications = ({ product }: ProductSpecificationsProps) => {
  const specifications = product.specifications || {};
  
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Specifications</h2>
      
      <div className="bg-white rounded-lg border divide-y">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">SKU</p>
              <p className="font-medium">{product.sku || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Stock</p>
              <p className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock} units
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Palette className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Brand</p>
              <p className="font-medium">{product.brand || 'Universal'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Category</p>
              <p className="font-medium">{product.category}</p>
            </div>
          </div>
        </div>
        
        {/* Technical Specifications */}
        {Object.keys(specifications).length > 0 && (
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b">
                  <span className="text-gray-600 capitalize">{key}</span>
                  <span className="font-medium text-gray-900">
                    {Array.isArray(value) ? value.join(', ') : String(value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Shipping Info */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping & Warranty</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Shipping</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Free shipping on orders over R500</li>
                <li>• Standard shipping: R65 (3-5 business days)</li>
                <li>• Express shipping: R120 (1-2 business days)</li>
                <li>• Delivery to major cities only</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Warranty</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• 1-year manufacturer warranty</li>
                <li>• 30-day return policy</li>
                <li>• Free returns for defective items</li>
                <li>• Customer support: 0861 123 456</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};