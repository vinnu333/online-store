'use client'

import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import { getProducts, Product } from '@/lib/products'
import { useEffect, useState } from 'react'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    // Fetch only first 3 products for home page
    getProducts().then(data => setProducts(data.slice(0, 3)))
  }, [])

  return (
    <main className="min-h-screen bg-deepBlack text-cream">
      <Hero />

      <section className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gold-500 mb-4 uppercase tracking-widest">
            Exquisite Collection
          </h2>
          <div className="h-px w-16 bg-white/20 mx-auto" />
          <p className="mt-6 text-gray-400 font-sans tracking-wide max-w-2xl mx-auto">
            Discover our handpicked selection of India's finest drapes, weaving stories of tradition and luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="/catalog" className="inline-block border-b border-gold-500 text-gold-500 pb-1 hover:text-white hover:border-white transition-colors uppercase tracking-widest text-sm">
            View All Sarees
          </a>
        </div>
      </section>
    </main>
  );
}
