import { Link } from '../lib/router';
import { useParams } from '../lib/routerHooks';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, MOCK_PRODUCTS } from '../data/mockProducts';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = CATEGORIES.find((c) => c.slug === slug && c.id !== 'all');

  if (!category) {
    return <NotFoundPage />;
  }

  const products = MOCK_PRODUCTS.filter((p) => p.category === category.id);
  const siblingCategories = CATEGORIES.filter(
    (c) => c.id !== 'all' && c.id !== category.id
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16 lg:px-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Catalogue', to: '/catalogue' },
          { label: category.label },
        ]}
      />

      <div className="border-b border-stone-200 pb-8">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-[#B48327]" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.22em] text-[#78716C] uppercase">
            Category Collection · {products.length}{' '}
            {products.length === 1 ? 'Entry' : 'Entries'}
          </span>
        </div>
        <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl lg:text-5xl">
          {category.label}
        </h1>
        <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[#57534E] sm:text-base">
          {category.description}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-14 border-t border-stone-200 pt-10">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#78716C] uppercase">
          Other Collections
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {siblingCategories.map((sibling) => (
            <Link
              key={sibling.id}
              to={`/category/${sibling.slug}`}
              className="inline-flex min-h-[40px] items-center border border-stone-300 bg-white px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]"
            >
              {sibling.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
