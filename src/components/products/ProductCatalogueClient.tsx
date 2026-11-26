'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, MessageCircle } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  getRelatedProducts,
  type ProductCategory,
  type ProductRecord,
} from '@/data/products';
import { buildProductWhatsAppUrl } from '@/lib/whatsapp';

interface ProductCatalogueClientProps {
  initialCategory?: string;
}

export function ProductCatalogueClient({ initialCategory }: ProductCatalogueClientProps) {
  const validInitial: ProductCategory = PRODUCT_CATEGORIES.includes(
    initialCategory as ProductCategory
  )
    ? (initialCategory as ProductCategory)
    : 'All';

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(validInitial);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<ProductRecord | null>(null);

  useEffect(() => {
    if (
      initialCategory &&
      PRODUCT_CATEGORIES.includes(initialCategory as ProductCategory)
    ) {
      setSelectedCategory(initialCategory as ProductCategory);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const relatedProducts = activeProduct
    ? getRelatedProducts(activeProduct.relatedIds)
    : [];

  return (
    <div>
      {/* Search & Category Controls */}
      <div className="rounded-xl border border-[#17283D]/10 bg-[#F4F5F6] p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#343A40]/55"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products (e.g. Banners, Gift Sets)..."
              aria-label="Search products"
              className="w-full rounded-md border border-[#17283D]/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#343A40] placeholder:text-[#343A40]/50 focus:border-[#17283D] focus:outline-none"
            />
          </div>

          <p className="text-xs font-medium text-[#343A40]/75">
            Showing <strong className="text-[#17283D]">{filteredProducts.length}</strong> of{' '}
            {PRODUCTS.length} confirmed catalogue products
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Product categories">
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#17283D] text-white'
                    : 'border border-[#17283D]/15 bg-white text-[#343A40] hover:border-[#17283D]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Representative Photography Disclosure */}
      <p className="mt-4 text-xs text-[#343A40]/70">
        Note: Product visuals shown below are representative product photography. Contact our
        sales team to review specifications and available formats for your order.
      </p>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#17283D]/15 bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-[#17283D]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-[#343A40]/75">
            Try clearing your search filter or message our team directly on WhatsApp to discuss
            custom corporate requirements.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 cursor-pointer rounded-md bg-[#17283D] px-4 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#17283D]/10 bg-white shadow-sm transition hover:border-[#C6A45F] hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F4F5F6]">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-block rounded bg-[#F4F5F6] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#17283D]">
                    {product.category}
                  </span>
                  <h2 className="mt-3 font-display text-xl font-bold text-[#17283D]">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#343A40]/85">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#17283D]/10 pt-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      product.enquiryService
                    )}&product=${encodeURIComponent(product.name)}#quote-form`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#17283D] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#C6A45F] hover:text-[#17283D]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="cursor-pointer rounded-md border border-[#17283D]/20 px-3.5 py-2.5 text-xs font-semibold text-[#17283D] transition hover:bg-[#F4F5F6]"
                  >
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Product Detail Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#17283D] shadow hover:bg-[#17283D] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="aspect-[4/3] bg-[#F4F5F6] md:aspect-auto">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="inline-block rounded bg-[#F4F5F6] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#17283D]">
                  {activeProduct.category}
                </span>
                <h2
                  id="product-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#17283D]"
                >
                  {activeProduct.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#343A40]">
                  {activeProduct.overview}
                </p>

                <div className="mt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#17283D]">
                    Common Business Applications
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#343A40]/85">
                    {activeProduct.useCases.map((useCase) => (
                      <li key={useCase} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C6A45F]" />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      activeProduct.enquiryService
                    )}&product=${encodeURIComponent(activeProduct.name)}#quote-form`}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C6A45F] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#17283D] transition hover:bg-[#B28E46]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildProductWhatsAppUrl(
                      activeProduct.name,
                      activeProduct.enquiryService
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E7E48] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#176539]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {relatedProducts.length > 0 && (
              <div className="border-t border-[#17283D]/10 bg-[#F4F5F6] p-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#17283D]">
                  Related Products
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {relatedProducts.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setActiveProduct(rel)}
                      className="cursor-pointer rounded-md border border-[#17283D]/10 bg-white p-3 text-left transition hover:border-[#C6A45F]"
                    >
                      <div className="text-xs font-bold text-[#17283D]">{rel.name}</div>
                      <div className="mt-0.5 text-[11px] text-[#343A40]/70">{rel.category}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
