// Curated high-resolution, reliable Unsplash imagery for event categories
const CATEGORY_ARTWORK = {
    tech: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    conference: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
    music: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
    concert: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    festival: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80',
    sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    workshop: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    show: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80',
    theatre: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
    party: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    business: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    art: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    comedy: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=1200&q=80',
    default: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80'
};

/**
 * Get a stunning artwork URL based on category keyword
 * @param {string} category 
 * @returns {string} Image URL
 */
export const getCategoryArtwork = (category = '') => {
    if (!category) return CATEGORY_ARTWORK.default;
    const lower = category.toLowerCase().trim();
    
    for (const [key, url] of Object.entries(CATEGORY_ARTWORK)) {
        if (lower.includes(key)) return url;
    }
    return CATEGORY_ARTWORK.default;
};

/**
 * Image error handler to fallback gracefully if an image URL fails to load
 * @param {Event} e 
 * @param {string} category 
 */
export const handleImageError = (e, category = '') => {
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = getCategoryArtwork(category);
};
