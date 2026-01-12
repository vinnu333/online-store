'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthProvider'
import { useState, useEffect } from 'react'
import { ShoppingBagIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

import { getCart } from '@/lib/cart'

export default function Navbar() {
    const { user, signOut } = useAuth()
    const [scrolled, setScrolled] = useState(false)
    const [cartCount, setCartCount] = useState(0)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)

        const updateCartCount = async () => {
            if (!user) {
                setCartCount(0)
                return
            }
            getCart().then(items => {
                const count = items.reduce((acc: number, item: any) => acc + item.quantity, 0)
                setCartCount(count)
            })
        }

        updateCartCount()
        window.addEventListener('cart-updated', updateCartCount)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('cart-updated', updateCartCount)
        }
    }, [user])

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${scrolled || isMenuOpen ? 'bg-deepBlack/95 backdrop-blur-md py-4 border-white/5' : 'bg-gradient-to-b from-black/80 to-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center text-cream">
                <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-3xl font-serif font-bold text-gold-500 tracking-widest hover:text-gold-400 transition-colors">SUV</Link>

                {/* Mobile Menu Toggle & Cart */}
                <div className="flex items-center gap-6 md:hidden">
                    {user && (
                        <Link href="/cart" className="relative hover:text-gold-500 transition-colors">
                            <ShoppingBagIcon className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-gold-500 text-deepBlack text-[10px] font-bold px-1 rounded-full min-w-[16px] text-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    )}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-cream">
                        {isMenuOpen ? <XMarkIcon className="w-8 h-8" /> : <Bars3Icon className="w-8 h-8" />}
                    </button>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8 font-sans text-xs uppercase tracking-[0.2em]">
                    <Link href="/catalog" className="hover:text-gold-500 transition-colors">Sarees</Link>
                    <Link href="/about" className="hover:text-gold-500 transition-colors">Atelier</Link>

                    <div className="flex items-center space-x-6 ml-6 pl-6 border-l border-white/10">
                        {user ? (
                            <>
                                <Link href="/cart" className="hover:text-gold-500 transition-colors flex items-center gap-2 relative">
                                    <ShoppingBagIcon className="w-5 h-5" />
                                    <span>Cart</span>
                                    {cartCount > 0 && (
                                        <span className="absolute -top-2 -right-3 bg-gold-500 text-deepBlack text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                                <button onClick={signOut} className="hover:text-gold-500 transition-colors flex items-center gap-2">
                                    <UserIcon className="w-5 h-5" />
                                    <span>Sign Out</span>
                                </button>
                            </>
                        ) : (
                            <Link href="/login" className="hover:text-gold-500 transition-colors">Sign In</Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`md:hidden absolute top-full left-0 w-full bg-deepBlack/95 border-b border-white/5 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-[80vh] opacity-100 py-8' : 'max-h-0 opacity-0 py-0'}`}>
                <div className="flex flex-col items-center space-y-8 font-sans text-sm uppercase tracking-[0.3em]">
                    <Link href="/catalog" onClick={() => setIsMenuOpen(false)} className="hover:text-gold-500 transition-colors">Sarees</Link>
                    <Link href="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-gold-500 transition-colors">Atelier</Link>
                    <div className="h-px w-12 bg-white/10" />
                    {user ? (
                        <>
                            <button onClick={() => { signOut(); setIsMenuOpen(false); }} className="hover:text-gold-500 transition-colors flex items-center gap-3">
                                <UserIcon className="w-5 h-5" />
                                <span>Sign Out</span>
                            </button>
                        </>
                    ) : (
                        <Link href="/login" onClick={() => setIsMenuOpen(false)} className="hover:text-gold-500 transition-colors">Sign In</Link>
                    )}
                </div>
            </div>
        </nav>
    )
}
