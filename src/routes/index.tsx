import { createFileRoute } from "@tanstack/react-router";
import { RestaurantPage } from "@/components/restaurant-page";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: 'Ayam Goreng Bang Awal — Ambil Sendiri Sepuasnya' },
    { name: 'description', content: 'Temukan cabang Ayam Goreng Bang Awal di Kendari dan Manado. Lihat menu, fasilitas, jam buka, dan hubungi cabang melalui WhatsApp.' },
    { property: 'og:title', content: 'Ayam Goreng Bang Awal — Ambil Sendiri Sepuasnya' },
    { property: 'og:description', content: 'Lima cabang, satu rasa yang dirindukan. Makan dan kumpul bersama di Bang Awal, Kendari dan Manado.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: RestaurantPage,
});
