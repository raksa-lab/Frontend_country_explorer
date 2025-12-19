declare module "recharts" {
  export const LineChart: any;
  export const Line: any;
  export const BarChart: any;
  export const Bar: any;
  export const XAxis: any;
  export const YAxis: any;
  export const CartesianGrid: any;
  export const Tooltip: any;
  export const Legend: any;
  export const ResponsiveContainer: any;
  const _default: any;
  export default _default;
}

declare module "@vercel/analytics/next" {
  import * as React from "react";
  export const Analytics: React.ComponentType<any>;
  export default Analytics;
}

declare module "@radix-ui/react-accordion" {
  export const Root: any;
  export const Item: any;
  export const Trigger: any;
  export const Header: any;
  export const Content: any;
  const _default: any;
  export default _default;
}

declare module "@radix-ui/react-slot" {
  export const Slot: any;
  const _default: any;
  export default _default;
}

declare module "class-variance-authority" {
  export const cva: any;
  export type VariantProps = any;
  const _default: any;
  export default _default;
}

declare module "embla-carousel-react" {
  export type UseEmblaCarouselType = any;
  const _default: any;
  export default _default;
}

declare module "@radix-ui/react-label" {
  import * as React from "react";
  export const Root: React.ComponentType<any>;
  export default Root;
}

declare module "@radix-ui/react-navigation-menu" {
  import * as React from "react";
  export const Root: React.ComponentType<any>;
  export const List: React.ComponentType<any>;
  export const Item: React.ComponentType<any>;
  export const Trigger: React.ComponentType<any>;
  export const Content: React.ComponentType<any>;
  export const Link: React.ComponentType<any>;
  export const Viewport: React.ComponentType<any>;
  export const Indicator: React.ComponentType<any>;
  export default {} as any;
}

declare module "@radix-ui/react-toggle-group" {
  export const Root: any;
  export const Item: any;
  export default {} as any;
}

declare module "react-hook-form" {
  export function useForm<TFieldValues = any, TContext = any>(
    ...args: any[]
  ): any;
  export function useFormContext<TFieldValues = any, TContext = any>(
    ...args: any[]
  ): any;
  export function useFormState(...args: any[]): any;
  export const Controller: any;
  export type ControllerProps<
    TFieldValues = any,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
  > = any;
  export const useController: any;
  export type FieldPath<T> = any;
  export type FieldValues = any;
  export type UseFormReturn<TFieldValues = any> = any;
  export const FormProvider: any;
  const _default: any;
  export default _default;
}
