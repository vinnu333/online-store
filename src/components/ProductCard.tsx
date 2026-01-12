import Image from 'next/image'
import Link from 'next/link'
import { PlusIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import { Product } from '@/lib/products'
import { addToCart } from '@/lib/cart'
import { useState, useRef, useEffect } from 'react'
import { useAuth } from '@/context/AuthProvider'

export default function ProductCard({ product }: { product: Product }) {
    const { user } = useAuth()
    const [buttonText, setButtonText] = useState('Add to Cart')
    const [adding, setAdding] = useState(false)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const handleAdd = async (e: React.MouseEvent) => {
        e.preventDefault()
        if (!user) {
            alert('Please sign in to shop.')
            return
        }
        setAdding(true)
        try {
            await addToCart(product.id)
            setButtonText('Added ✓')
            setTimeout(() => setButtonText('Add to Cart'), 2000)
        } catch (e: any) {
            console.error('Error adding to cart:', e)
            alert(`Failed: ${e.message}`)
        }
        setAdding(false)
    }

    // List of high-quality saree image IDs from Unsplash
    const getRandomSaree = (id: string) => {
        const sarees = [
            '1583333222247-48a666dd1a39', // Gold/Cream
            '1610030469983-98e550d6193c', // Red/Gold
            '1601342654302-3837b036c342', // Pink/Silk
            '1594451249339-383637172778', // Verified Saree 1
            '1617627143750-d86bc21e42bb', // Blue
            '1590156206657-37c225091705', // Elegant Brown
            '1595053825031-64e7c7a52441', // Silk Green
            '1589139209558-76ea4c498704', // Patterned Red
            '1611080512845-a46f6631ad22', // Purple Silk
        ]
        const idx = Math.abs(id.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % sarees.length
        return `https://images.unsplash.com/photo-${sarees[idx]}?auto=format&fit=crop&w=600&q=80`
    }

    const isPlaceholder = (url: string | null) => {
        if (!url) return true
        if (url.includes('placehold.co')) return true
        if (url.includes('placeholder.com')) return true
        if (url.includes('ibb.co/') && !url.match(/\.(jpg|jpeg|png|webp|gif)$/i)) return true
        return false
    }

    const baseImage = isPlaceholder(product.image_url)
        ? getRandomSaree(product.id)
        : product.image_url!

    const allImages = [baseImage, ...(product.images || [])]

    const nextImage = (e: React.MouseEvent) => {
        e.preventDefault()
        setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
    }

    const prevImage = (e: React.MouseEvent) => {
        e.preventDefault()
        setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
    }

    return (
        <div className="group relative bg-white/5 border border-white/10 hover:border-gold-500/50 transition-all duration-500 flex flex-col h-full shadow-2xl">
            <Link href={`/products/${product.id}`} className="absolute inset-0 z-10" />

            <div className="relative aspect-[3/4] overflow-hidden w-full bg-neutral-900">
                {/* Image Slider */}
                <div className="relative w-full h-full">
                    {allImages.map((img, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                                }`}
                        >
                            <Image
                                src={img}
                                alt={`${product.name} - ${index}`}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover"
                                priority={index === 0}
                            />
                        </div>
                    ))}
                </div>

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 group-hover:from-black/40 transition-colors duration-500" />

                {/* Navigation Arrows */}
                {allImages.length > 1 && (
                    <>
                        <button
                            onClick={prevImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 hover:bg-gold-600/50 transition-all duration-300"
                            aria-label="Previous image"
                        >
                            <ChevronLeftIcon className="w-5 h-5" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 hover:bg-gold-600/50 transition-all duration-300"
                            aria-label="Next image"
                        >
                            <ChevronRightIcon className="w-5 h-5" />
                        </button>
                    </>
                )}

                {/* Pagination Dots */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                    {allImages.map((_, index) => (
                        <div
                            key={index}
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${index === currentImageIndex ? 'bg-gold-500 w-4' : 'bg-white/50'
                                }`}
                        />
                    ))}
                </div>

                {/* Out of Stock / Quick Action Overlay */}
                {product.stock === 0 ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70 z-20 backdrop-blur-[2px]">
                        <span className="px-6 py-3 border border-gold-500/50 text-gold-500 tracking-[0.3em] uppercase text-xs font-bold bg-black/40">
                            Out of Stock
                        </span>
                    </div>
                ) : (
                    <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-all duration-500 z-20 opacity-0 group-hover:opacity-100">
                        <button
                            onClick={handleAdd}
                            disabled={adding}
                            className={`w-full py-3.5 ${buttonText === 'Added ✓' ? 'bg-green-600 text-white' : 'bg-gold-600 text-deepBlack'} font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-cream hover:text-gold-900 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)] disabled:opacity-50`}
                        >
                            {adding ? 'Adding...' : <>{buttonText === 'Add to Cart' && <PlusIcon className="w-4 h-4" />} {buttonText}</>}
                        </button>
                    </div>
                )}
            </div>

            <div className="p-6 text-center flex-grow flex flex-col justify-between pointer-events-none relative overflow-hidden bg-gradient-to-b from-transparent to-black/20">
                <div className="relative z-10">
                    <p className="text-[10px] text-gold-500/80 uppercase tracking-[0.3em] mb-3">{product.category}</p>
                    <h3 className="text-xl font-serif text-cream mb-3 group-hover:text-gold-500 transition-colors duration-500 leading-relaxed">
                        {product.name}
                    </h3>
                </div>
                <div className="relative z-10">
                    <div className="h-px w-8 bg-gold-500/30 mx-auto mb-4 group-hover:w-16 transition-all duration-700" />
                    <p className="text-gold-500 font-sans font-medium tracking-[0.1em] text-lg">
                        ${product.price ? product.price.toFixed(2) : '0.00'}
                    </p>
                </div>
            </div>
        </div>
    )
}

