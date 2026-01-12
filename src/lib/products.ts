import { createClient } from '@/lib/supabase/client'

export type Product = {
    id: string
    name: string
    price: number
    image_url: string
    category: string
    description?: string
    images?: string[]
    stock?: number
}

export async function getProducts(): Promise<Product[]> {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching products:', error)
        return []
    }
    return data || []
}

export async function getProduct(id: string): Promise<Product | null> {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching product:', error)
        return null
    }
    return data
}

// Keep this for fallback / type reference if needed, but we'll try to move away from it.
export const PRODUCTS: Product[] = []

