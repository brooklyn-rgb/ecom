// components/admin/forms/CategoryForm.tsx
'use client';

import { useState, useEffect } from 'react';
import { 
  Folder, 
  Upload, 
  X, 
  Globe, 
  Eye, 
  EyeOff,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/shared/ui/Button';

interface CategoryFormProps {
  initialData?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  parentCategories?: any[];
}

export default function CategoryForm({ 
  initialData, 
  onSubmit, 
  onCancel, 
  isSubmitting = false,
  parentCategories = []
}: CategoryFormProps) {
  const isEditMode = !!initialData?.id;

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    parentId: '',
    image: '',
    bannerImage: '',
    icon: '',
    displayOrder: 0,
    isActive: true,
    metaTitle: '',
    metaDescription: '',
    seoKeywords: [] as string[],
    filters: [] as any[]
  });

  // UI state
  const [newKeyword, setNewKeyword] = useState('');
  const [newFilter, setNewFilter] = useState({ name: '', type: 'checkbox', values: [''] });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form with initial data
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        slug: initialData.slug || generateSlug(initialData.name || ''),
        description: initialData.description || '',
        parentId: initialData.parentId || '',
        image: initialData.image || '',
        bannerImage: initialData.bannerImage || '',
        icon: initialData.icon || '📂',
        displayOrder: initialData.displayOrder || 0,
        isActive: initialData.isActive ?? true,
        metaTitle: initialData.metaTitle || '',
        metaDescription: initialData.metaDescription || '',
        seoKeywords: initialData.seoKeywords || [],
        filters: initialData.filters || []
      });
    }
  }, [initialData