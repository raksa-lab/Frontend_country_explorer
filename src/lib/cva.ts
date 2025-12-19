export type VariantProps<T = any> = any;

export function cva(base: string, config?: any) {
  return (opts: { [key: string]: string | undefined } = {}) => {
    const parts: string[] = [base];
    if (config?.variants) {
      for (const key of Object.keys(config.variants)) {
        const val = (opts as any)[key];
        if (val && config.variants[key]?.[val]) {
          parts.push(config.variants[key][val]);
        }
      }
    }
    if (opts.className) parts.push(opts.className);
    return parts.filter(Boolean).join(" ");
  };
}
