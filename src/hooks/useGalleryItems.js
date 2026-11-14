import { useEffect, useState } from 'react';
import { productGalleryItems } from '../data/productGalleryData';
import { getDynamicGalleryItems } from '../lib/supabase';

export function useGalleryItems() {
  const [items, setItems] = useState(productGalleryItems);

  useEffect(() => {
    let active = true;
    getDynamicGalleryItems().then(customItems => {
      if (!active || !Array.isArray(customItems) || !customItems.length) return;
      const uploaded = customItems.filter(item => item?.image).map((item, index) => ({
        id: item.id || `uploaded-${index}`,
        title: item.title?.trim() || 'Product Photo',
        category: item.category || 'Products',
        image: item.image,
      }));
      setItems([...uploaded, ...productGalleryItems]);
    }).catch(() => {
      // The local collection stays available if uploaded photos cannot load.
    });
    return () => { active = false; };
  }, []);

  return items;
}
