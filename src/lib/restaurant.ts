import { z } from 'zod';

export const branches = [
  { id: 'baruga', name: 'Baruga', city: 'Kendari', phone: '0813-6715-5000', address: '', mapsUrl: 'https://maps.app.goo.gl/MhjRgos4NB7qmhS96?g_st=aw' },
  { id: 'abunawas', name: 'Abunawas', city: 'Kendari', phone: '0811-1110-3337', address: '', mapsUrl: 'https://maps.app.goo.gl/azefZkkMSLfPYL78A' },
  { id: 'sao-sao', name: 'Sao-sao', city: 'Kendari', phone: '0822-2311-2353', address: '', mapsUrl: 'https://maps.app.goo.gl/UXZk2HU7y4Qkn8Uf8?g_st=aw' },
  { id: 'bypass', name: 'Bypass', city: 'Kendari', phone: '0812-4333-3153', address: '', mapsUrl: 'https://maps.app.goo.gl/3U2LE3hqDShMKqfp9' },
  { id: 'manado', name: 'Manado', city: 'Manado', phone: '0812-7094-3777', address: '', mapsUrl: 'https://maps.app.goo.gl/3NFvUyRpPE52eRCx9?g_st=aw' },
];
export type Branch = (typeof branches)[number];
export function whatsappUrl(phone: string, message: string) {
  const validated = z.string().regex(/^0[0-9-]{9,17}$/).parse(phone);
  const text = z.string().trim().min(1).max(2000).parse(message);
  return `https://wa.me/62${validated.replace(/-/g, '').slice(1)}?text=${encodeURIComponent(text)}`;
}
export function hoursForDay(day: number) { return day === 6 ? '11.00–23.00 WITA' : '09.00–23.00 WITA'; }
export const feedbackSchema = z.object({
  name: z.string().trim().min(2, 'Nama minimal 2 karakter.').max(100),
  branch: z.enum(['baruga', 'abunawas', 'sao-sao', 'bypass', 'manado']),
  message: z.string().trim().min(10, 'Tuliskan minimal 10 karakter.').max(1000),
});
