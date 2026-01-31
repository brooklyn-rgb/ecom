// lib/utils/router.ts
import { useRouter as useNextRouter } from 'next/navigation';
import type { Route } from 'next';

export const useSafeRouter = () => {
  const router = useNextRouter();
  
  const safePush = (url: Route) => {
    router.push(url);
  };
  
  const safeReplace = (url: Route) => {
    router.replace(url);
  };
  
  const safePrefetch = (url: Route) => {
    router.prefetch(url);
  };
  
  return {
    push: safePush,
    replace: safeReplace,
    prefetch: safePrefetch,
    back: router.back,
    forward: router.forward,
    refresh: router.refresh,
  };
};

// Then use it in your component:
// import { useSafeRouter } from '@/lib/utils/router';
// const router = useSafeRouter();
// router.push('/checkout');