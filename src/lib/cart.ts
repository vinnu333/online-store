import { createClient } from '@/lib/supabase/client'

export async function addToCart(productId: string, quantity: number = 1) {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        throw new Error('Please sign in to add items to your persistent cart.')
    }

    // Check if item exists
    const { data: existing } = await supabase
        .from('cart_items')
        .select('*')
        .eq('product_id', productId)
        .eq('user_id', user.id)
        .single()

    if (existing) {
        const { error } = await supabase
            .from('cart_items')
            .update({ quantity: existing.quantity + quantity })
            .eq('id', existing.id)
        if (error) throw error
    } else {
        const { error } = await supabase
            .from('cart_items')
            .insert({ product_id: productId, user_id: user.id, quantity })
        if (error) throw error
    }
    window.dispatchEvent(new Event('cart-updated'))
}

export async function getCart() {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('cart_items')
        .select(`
            id,
            quantity,
            products (
                id,
                name,
                price,
                image_url,
                category
            )
        `)

    if (error) {
        console.error('Error fetching cart:', error)
        return []
    }
    return data
}

export async function removeFromCart(itemId: string) {
    const supabase = createClient()
    const { error } = await supabase.from('cart_items').delete().eq('id', itemId)
    if (error) throw error
}
