// lib/hooks/useAppRouter.ts
'use client';

import { useRouter as useNextRouter, usePathname } from 'next/navigation';

type AppRoute = string;

export const useAppRouter = () => {
  const router = useNextRouter();
  const pathname = usePathname();

  const push = (url: AppRoute) => {
    router.push(url as any);
  };

  const replace = (url: AppRoute) => {
    router.replace(url as any);
  };

  const prefetch = (url: AppRoute) => {
    router.prefetch(url as any);
  };

  return {
    push,
    replace,
    prefetch,
    back: router.back,
    forward: router.forward,
    refresh: router.refresh,
    pathname,
  };
};

// Then use it in your components:
// import { useAppRouter } from '@/lib/hooks/useAppRouter';
// const router = useAppRouter();
// router.push('/checkout/review'); // No type errors