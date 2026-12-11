export interface PolishSection {
    id: 'inicio' | 'galeria' | 'servicios' | 'politicas';
    label: string;
    shadeName: string;
    color: string;
    glow: string;
    accentSoft: string;
}

export const POLISH_SECTIONS: PolishSection[] = [
    {
        id: 'inicio',
        label: 'Inicio',
        shadeName: 'Lavanda Seda',
        color: '#a79bdb',
        glow: 'rgba(167, 155, 219, 0.32)',
        accentSoft: '#dcd8ee',
    },
    {
        id: 'galeria',
        label: 'Galería',
        shadeName: 'Rosa Cat-Eye',
        color: '#e574a8',
        glow: 'rgba(229, 116, 168, 0.30)',
        accentSoft: '#fbcfe8',
    },
    {
        id: 'servicios',
        label: 'Servicios',
        shadeName: 'Perla Champagne',
        color: '#e6c280',
        glow: 'rgba(230, 194, 128, 0.28)',
        accentSoft: '#fef3c7',
    },
    {
        id: 'politicas',
        label: 'Citas',
        shadeName: 'Nude Rosé',
        color: '#d99082',
        glow: 'rgba(217, 144, 130, 0.30)',
        accentSoft: '#fed7cc',
    },
];

export interface GalleryItem {
    id: string;
    title: string;
    tag: 'Cat-Eye' | 'Acrílico' | 'Minimal';
    image: string;
    note: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
    {
        id: 'paola-signature',
        title: 'Cat-Eye Floral Signature',
        tag: 'Cat-Eye',
        image: '/images/studio-nails-paola.jpg',
        note: 'Trabajo real de Paola Hernández · Efecto ojo de gato con detalle floral en relieve.',
    },
    {
        id: 'lavanda-seda',
        title: 'Lavanda Seda Cat-Eye',
        tag: 'Cat-Eye',
        image: '/images/look-lavanda.jpg',
        note: 'Reflejo magnético lavanda seda con acabado cristal.',
    },
    {
        id: 'rojo-rubi',
        title: 'Rojo Rubí Mirror',
        tag: 'Acrílico',
        image: '/images/look-rubi.jpg',
        note: 'Rojo intenso con brillo espejo de larga duración.',
    },
    {
        id: 'french-perla',
        title: 'Micro French Perla',
        tag: 'Minimal',
        image: '/images/look-french.jpg',
        note: 'Base lechosa con punta francesa fina perlada.',
    },
    {
        id: 'terciopelo-negro',
        title: 'Terciopelo Obsidiana',
        tag: 'Cat-Eye',
        image: '/images/look-negro.jpg',
        note: 'Negro profundo con destello magnético plata-violeta.',
    },
    {
        id: 'pearl-almond',
        title: 'Almond Glazed Pearl',
        tag: 'Minimal',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
        note: 'Acabado perla espejo ultrabrillante sobre estructura almendra.',
    },
];
