// lib/utils/categoryHelpers.ts
export function getCategoryName(category: any): string {
  if (!category) return 'Uncategorized';
  
  if (typeof category === 'string') {
    return category;
  }
  
  if (typeof category === 'object') {
    // If it's a category object with name property
    if (category.name) {
      return category.name;
    }
    
    // If it's a Mongoose populated category
    if (category._id && category.name) {
      return category.name;
    }
  }
  
  return 'Uncategorized';
}

// Optional: Also create a helper to get category slug
export function getCategorySlug(category: any): string {
  if (!category) return '';
  
  if (typeof category === 'string') {
    return category.toLowerCase().replace(/\s+/g, '-');
  }
  
  if (typeof category === 'object') {
    if (category.slug) {
      return category.slug;
    }
    
    if (category.name) {
      return category.name.toLowerCase().replace(/\s+/g, '-');
    }
  }
  
  return '';
}