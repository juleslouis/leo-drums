import { Link } from 'react-router-dom'
import { lessonCount, totalMinutes, type Product } from '../content/products'
import { minutes, price } from '../lib/format'
import { Arrow } from './Icons'
import { ProductVisual } from './ui'

export function ProductCard({ product, detailed = false }: { product: Product; detailed?: boolean }) {
  return (
    <Link to={`/courses/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2 transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:border-line-2 hover:bg-ink-3">
      <div className="aspect-[16/11] overflow-hidden">
        <ProductVisual product={product} className="transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
          <span>{product.level}</span>
          <span className="text-line-2">·</span>
          <span>{lessonCount(product)} leçons</span>
          <span className="text-line-2">·</span>
          <span>{minutes(totalMinutes(product))}</span>
        </div>
        <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{product.name}</h3>
        <p className="mt-2 leading-relaxed text-soft">{product.tagline}</p>

        {detailed && (
          <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[14px] text-soft">
            {product.modules.slice(0, 4).map((m) => (
              <li key={m.id} className="flex gap-3">
                <span className="font-mono text-[11px] leading-6 text-mute">{m.id.replace('m', '0')}</span>
                <span className="leading-6">{m.title}</span>
              </li>
            ))}
            {product.modules.length > 4 && (
              <li className="pl-8 text-mute">+ {product.modules.length - 4} module{product.modules.length - 4 > 1 ? 's' : ''}</li>
            )}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between pt-6">
          <div>
            <span className="text-[24px] font-semibold tracking-tight">{price(product.price)}</span>
            <span className="ml-2 text-[13px] text-mute">accès illimité</span>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-2 text-paper transition-all duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
            <Arrow size={16} />
          </span>
        </div>
      </div>
    </Link>
  )
}
