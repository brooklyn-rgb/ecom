// types/global.d.ts
declare global {
  // Extend Next.js router types
  interface NextRouter {
    push(url: string): void;
  }
}

export {};