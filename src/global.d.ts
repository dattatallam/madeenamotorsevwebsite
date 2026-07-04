// Lightweight module fallbacks to silence missing type declarations during local edits.
declare module "@tanstack/react-router";
declare module "lucide-react";

declare module "*.png" {
  const src: string;
  export default src;
}
declare module "*.jpg" {
  const src: string;
  export default src;
}
declare module "*.jpeg" {
  const src: string;
  export default src;
}
declare module "*.asset.json" {
  const value: { url: string } & Record<string, unknown>;
  export default value;
}

// Minimal React typings to allow local editing without installing node_modules
declare module "react" {
  export type SetStateAction<T> = T | ((prevState: T) => T);
  export function useState<T = unknown>(initial?: T): [T, (v: SetStateAction<T>) => void];
  export function useEffect(...args: unknown[]): unknown;
  export function useMemo<T>(factory: () => T, deps?: unknown[]): T;
  export function useRef<T>(initialValue: T): { current: T };
  export type ComponentProps<T> = any;
  export type ChangeEvent<T = unknown> = { target: T };
  export type ReactNode = unknown;
  export default unknown;
}

declare module "react/jsx-runtime" {
  export function jsx(type: unknown, props?: unknown, key?: string | number): unknown;
  export function jsxs(type: unknown, props?: unknown, key?: string | number): unknown;
  export function jsxDEV(
    type: unknown,
    props?: unknown,
    key?: string | number,
    ...rest: unknown[]
  ): unknown;
}

// Fallback JSX intrinsic elements to avoid "no interface JSX.IntrinsicElements" errors
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: unknown;
  }
}

// Minimal React namespace for common types used in the codebase
declare namespace React {
  type ReactNode = unknown;
  type ChangeEvent<T = unknown> = { target: T };
}

// Vite client types fallback
declare module "vite/client";

// Treat local UI components as `unknown` to avoid strict prop typing while editing
declare module "@/components/ui/badge" {
  export const Badge: (props: unknown) => unknown;
  export default unknown;
}
