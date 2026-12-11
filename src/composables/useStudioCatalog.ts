import { onMounted, ref } from 'vue';

export interface PublicService {
    ulid: string;
    name: string;
    category: string;
    duration_minutes: number;
    length_variant: string;
    public_price: string | null;
}

export interface PublicCatalogResponse {
    studio: {
        ulid: string;
        name: string;
        currency_code: string;
        currency_symbol: string;
        show_public_prices: boolean;
    };
    services: PublicService[];
}

export function useStudioCatalog() {
    const catalogUrl = (import.meta.env.VITE_STUDIO_CATALOG_URL ?? '').trim();
    const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '584120000000').replace(/\D/g, '');
    const instagramUrl = (import.meta.env.VITE_INSTAGRAM_URL ?? 'https://www.instagram.com/unaspao13/').trim();

    const loading = ref(false);
    const error = ref<string | null>(null);
    const data = ref<PublicCatalogResponse | null>(null);

    const isConfigured = Boolean(catalogUrl && !catalogUrl.includes('PEGA_AQUI'));

    async function load(): Promise<void> {
        if (!isConfigured) return;
        loading.value = true;
        error.value = null;
        try {
            const response = await fetch(catalogUrl, {
                headers: { Accept: 'application/json' },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            data.value = (await response.json()) as PublicCatalogResponse;
        } catch {
            error.value = 'No pudimos cargar el catálogo en este momento. Escríbenos por WhatsApp para agendar.';
        } finally {
            loading.value = false;
        }
    }

    function whatsappLink(serviceName?: string): string {
        const text = serviceName
            ? `¡Hola Paola! Vi tu página Uñaspao y me gustaría agendar el servicio: ${serviceName}.`
            : '¡Hola Paola! Vi tu página Uñaspao y me gustaría consultar disponibilidad para una cita.';
        return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    }

    onMounted(load);

    return {
        loading,
        error,
        data,
        isConfigured,
        instagramUrl,
        whatsappLink,
        reload: load,
    };
}
