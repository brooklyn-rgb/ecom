// components/shared/ui/LoadingSkeleton.tsx
export default function LoadingSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Image Skeleton */}
        <div>
          <div className="bg-gray-200 rounded-lg aspect-square"></div>
          <div className="flex gap-2 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-20 h-20 bg-gray-200 rounded-md"></div>
            ))}
          </div>
        </div>
        
        {/* Details Skeleton */}
        <div className="space-y-6">
          <div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
          
          <div className="h-10 bg-gray-200 rounded w-1/3"></div>
          
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          
          <div className="space-y-3 pt-4 border-t">
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}