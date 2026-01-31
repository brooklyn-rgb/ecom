import { ICategory } from '@/models/Category';

// Use the type here for the 'categories' array
export const getProductCategoryName = (categories: ICategory[], categoryId: string): string => {
  const category = categories.find((cat) => 
    cat._id?.toString() === categoryId?.toString()
  );
  return category ? category.name : 'Uncategorized';
};
