import type { Product } from '@/lib/products';

const sizes = {
  sm: { box: 'w-9 h-9 rounded-xl', coin: 'w-6 h-6 text-[10px]' },
  md: { box: 'w-12 h-12 rounded-2xl', coin: 'w-8 h-8 text-xs' },
  lg: { box: 'w-16 h-16 rounded-2xl', coin: 'w-11 h-11 text-base' },
};

/** A product's logo mark: its main colour with its initials on a highlight coin. */
export default function ProductMark({ product, size = 'md' }: { product: Product; size?: keyof typeof sizes }) {
  const s = sizes[size];
  return (
    <span
      className={`${s.box} inline-flex items-center justify-center shrink-0 shadow-sm`}
      style={{ background: `linear-gradient(135deg, ${product.accent.main}, ${product.accent.dark})` }}
      aria-hidden="true"
    >
      <span
        className={`${s.coin} rounded-full inline-flex items-center justify-center font-black tracking-tight`}
        style={{ background: product.accent.highlight, color: product.accent.dark }}
      >
        {product.initials}
      </span>
    </span>
  );
}
