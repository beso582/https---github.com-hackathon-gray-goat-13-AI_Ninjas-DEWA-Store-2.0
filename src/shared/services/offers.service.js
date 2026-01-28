import { supabase } from './supabase';

export const offersService = {
    // Get all approved offers
    async getApprovedOffers(filters = {}) {
        let query = supabase
            .from('offers')
            .select(`
        *,
        partner:partners(*),
        category:categories(*),
        images:offer_images(*)
      `)
            .eq('status', 'approved')
            .gte('valid_to', new Date().toISOString().split('T')[0])
            .order('created_at', { ascending: false });

        // Apply filters
        if (filters.category_id) {
            query = query.eq('category_id', filters.category_id);
        }

        if (filters.emirate) {
            query = query.contains('emirate', [filters.emirate]);
        }

        if (filters.search) {
            query = query.or(`title_en.ilike.%${filters.search}%,title_ar.ilike.%${filters.search}%,description_en.ilike.%${filters.search}%,description_ar.ilike.%${filters.search}%`);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data;
    },

    // Get expiring offers (within 7 days)
    async getExpiringOffers() {
        const today = new Date();
        const sevenDaysLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

        const { data, error } = await supabase
            .from('offers')
            .select(`
        *,
        partner:partners(*),
        category:categories(*),
        images:offer_images(*)
      `)
            .eq('status', 'approved')
            .gte('valid_to', today.toISOString().split('T')[0])
            .lte('valid_to', sevenDaysLater.toISOString().split('T')[0])
            .order('valid_to', { ascending: true });

        if (error) throw error;
        return data;
    },

    // Get nearby offers
    async getNearbyOffers(latitude, longitude, radiusKm = 10) {
        // Get all offers with location
        const { data, error } = await supabase
            .from('offers')
            .select(`
        *,
        partner:partners(*),
        category:categories(*),
        images:offer_images(*)
      `)
            .eq('status', 'approved')
            .gte('valid_to', new Date().toISOString().split('T')[0])
            .not('latitude', 'is', null)
            .not('longitude', 'is', null);

        if (error) throw error;

        // Filter by distance (simple calculation)
        const nearbyOffers = data.filter(offer => {
            const distance = calculateDistance(
                latitude,
                longitude,
                offer.latitude,
                offer.longitude
            );
            return distance <= radiusKm;
        });

        return nearbyOffers;
    },

    // Get offer by ID
    async getOfferById(id) {
        const { data, error } = await supabase
            .from('offers')
            .select(`
        *,
        partner:partners(*),
        category:categories(*),
        images:offer_images(*)
      `)
            .eq('id', id)
            .single();

        if (error) throw error;

        // Increment view count
        await this.incrementViewCount(id);

        return data;
    },

    // Increment view count
    async incrementViewCount(offerId) {
        const { error } = await supabase.rpc('increment_view_count', {
            offer_id: offerId,
        });

        if (error) {
            // Fallback if RPC doesn't exist
            const { data: offer } = await supabase
                .from('offers')
                .select('view_count')
                .eq('id', offerId)
                .single();

            if (offer) {
                await supabase
                    .from('offers')
                    .update({ view_count: (offer.view_count || 0) + 1 })
                    .eq('id', offerId);
            }
        }
    },

    // Create offer (partner)
    async createOffer(offerData, userId) {
        const { data, error } = await supabase
            .from('offers')
            .insert({
                ...offerData,
                created_by: userId,
                status: 'pending',
            })
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    // Update offer (partner)
    async updateOffer(offerId, offerData) {
        const { data, error } = await supabase
            .from('offers')
            .update({
                ...offerData,
                status: 'pending', // Reset to pending on edit
                updated_at: new Date().toISOString(),
            })
            .eq('id', offerId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    // Get partner offers
    async getPartnerOffers(partnerId) {
        const { data, error } = await supabase
            .from('offers')
            .select(`
        *,
        category:categories(*),
        images:offer_images(*)
      `)
            .eq('partner_id', partnerId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    },

    // Upload offer images
    async uploadOfferImages(offerId, files) {
        const imageUrls = [];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const fileExt = file.name.split('.').pop();
            const fileName = `${offerId}_${Date.now()}_${i}.${fileExt}`;
            const filePath = `offer-images/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('offer-images')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('offer-images')
                .getPublicUrl(filePath);

            imageUrls.push(publicUrl);

            // Insert into offer_images table
            await supabase
                .from('offer_images')
                .insert({
                    offer_id: offerId,
                    image_url: publicUrl,
                    display_order: i,
                });
        }

        return imageUrls;
    },
};

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function toRad(degrees) {
    return degrees * (Math.PI / 180);
}
