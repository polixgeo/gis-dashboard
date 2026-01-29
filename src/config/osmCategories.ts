import type { OSMCategories } from '../types';

export const OSM_CATEGORIES: OSMCategories = {
  amenity: {
    label: 'Servicios',
    icon: 'environment',
    subcategories: {
      sustenance: {
        label: 'Alimentación',
        tags: ['restaurant', 'cafe', 'bar', 'fast_food', 'pub']
      },
      education: {
        label: 'Educación',
        tags: ['school', 'university', 'college', 'kindergarten', 'library']
      },
      transportation: {
        label: 'Transporte',
        tags: ['bus_station', 'taxi', 'fuel', 'parking', 'bicycle_parking']
      },
      financial: {
        label: 'Financiero',
        tags: ['bank', 'atm', 'bureau_de_change']
      },
      healthcare: {
        label: 'Salud',
        tags: ['hospital', 'clinic', 'pharmacy', 'dentist', 'doctors']
      },
      entertainment: {
        label: 'Entretenimiento',
        tags: ['cinema', 'theatre', 'nightclub', 'casino']
      },
      public_service: {
        label: 'Servicios Públicos',
        tags: ['police', 'fire_station', 'post_office', 'townhall', 'courthouse']
      }
    }
  },

  building: {
    label: 'Edificios',
    icon: 'home',
    subcategories: {
      residential: {
        label: 'Residencial',
        tags: ['apartments', 'house', 'residential', 'dormitory']
      },
      commercial: {
        label: 'Comercial',
        tags: ['commercial', 'office', 'retail', 'supermarket']
      },
      religious: {
        label: 'Religioso',
        tags: ['church', 'mosque', 'temple', 'synagogue', 'cathedral']
      },
      civic: {
        label: 'Cívico',
        tags: ['civic', 'government', 'hospital', 'school', 'university']
      }
    }
  },

  highway: {
    label: 'Vías',
    icon: 'car',
    subcategories: {
      major: {
        label: 'Principales',
        tags: ['motorway', 'trunk', 'primary', 'secondary']
      },
      minor: {
        label: 'Secundarias',
        tags: ['tertiary', 'residential', 'unclassified', 'service']
      },
      paths: {
        label: 'Peatonales',
        tags: ['pedestrian', 'footway', 'cycleway', 'path', 'steps']
      }
    }
  },

  tourism: {
    label: 'Turismo',
    icon: 'camera',
    subcategories: {
      accommodation: {
        label: 'Alojamiento',
        tags: ['hotel', 'hostel', 'motel', 'guest_house', 'camp_site']
      },
      attractions: {
        label: 'Atracciones',
        tags: ['attraction', 'museum', 'zoo', 'theme_park', 'viewpoint']
      },
      information: {
        label: 'Información',
        tags: ['information', 'artwork', 'gallery']
      }
    }
  },

  natural: {
    label: 'Natural',
    icon: 'environment',
    subcategories: {
      water: {
        label: 'Agua',
        tags: ['water', 'wetland', 'bay', 'beach', 'spring']
      },
      vegetation: {
        label: 'Vegetación',
        tags: ['wood', 'tree', 'scrub', 'grassland', 'heath']
      },
      landform: {
        label: 'Relieve',
        tags: ['peak', 'cliff', 'volcano', 'valley', 'ridge']
      }
    }
  },

  shop: {
    label: 'Comercios',
    icon: 'shop',
    subcategories: {
      food: {
        label: 'Alimentación',
        tags: ['supermarket', 'bakery', 'butcher', 'greengrocer', 'convenience']
      },
      general: {
        label: 'General',
        tags: ['department_store', 'mall', 'clothes', 'shoes', 'jewelry']
      },
      electronics: {
        label: 'Electrónica',
        tags: ['electronics', 'computer', 'mobile_phone']
      }
    }
  },

  leisure: {
    label: 'Ocio',
    icon: 'smile',
    subcategories: {
      sports: {
        label: 'Deportes',
        tags: ['sports_centre', 'stadium', 'pitch', 'swimming_pool', 'fitness_centre']
      },
      parks: {
        label: 'Parques',
        tags: ['park', 'garden', 'playground', 'nature_reserve']
      }
    }
  },

  historic: {
    label: 'Histórico',
    icon: 'history',
    subcategories: {
      monuments: {
        label: 'Monumentos',
        tags: ['monument', 'memorial', 'castle', 'ruins', 'archaeological_site']
      }
    }
  }
};

// Helper to convert categories to tree data for Ant Design
export const getCategoryTreeData = () => {
  return Object.entries(OSM_CATEGORIES).map(([key, category]) => ({
    title: category.label,
    key: key,
    icon: category.icon,
    children: Object.entries(category.subcategories).map(([subKey, sub]) => ({
      title: sub.label,
      key: `${key}:${subKey}`,
      children: sub.tags.map(tag => ({
        title: tag,
        key: `${key}:${tag}`,
        isLeaf: true
      }))
    }))
  }));
};

// Color mapping for categories
export const CATEGORY_COLORS: Record<string, string> = {
  amenity: '#e74c3c',
  building: '#9b59b6',
  highway: '#f39c12',
  tourism: '#3498db',
  natural: '#27ae60',
  shop: '#e91e63',
  leisure: '#00bcd4',
  historic: '#795548'
};
