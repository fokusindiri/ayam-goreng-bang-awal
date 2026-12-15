import { describe, expect, it } from 'vitest';
import { branches, hoursForDay, whatsappUrl, feedbackSchema } from './restaurant';
describe('Kontak cabang',()=>{
 it.each([
  ['Baruga','0813-6715-5000','6281367155000'],
  ['Abunawas','0811-1110-3337','6281111103337'],
  ['Sao-sao','0822-2311-2353','6282223112353'],
  ['Bypass','0812-4333-3153','6281243333153'],
  ['Manado','0812-7094-3777','6281270943777'],
 ])('%s memakai kontak yang diberikan', (name,phone,international)=>{
  const item=branches.find(branch=>branch.name===name);
  expect(item?.phone).toBe(phone);
  expect(whatsappUrl(phone,'Halo & terima kasih')).toBe(`https://wa.me/${international}?text=Halo%20%26%20terima%20kasih`);
 });
});
describe('Jam operasional WITA',()=>{
 it.each([0,1,2,3,4,5])('hari %i buka 09.00–23.00',day=>expect(hoursForDay(day)).toBe('09.00–23.00 WITA'));
 it('Sabtu buka 11.00–23.00',()=>expect(hoursForDay(6)).toBe('11.00–23.00 WITA'));
});
describe('Validasi WhatsApp',()=>{
 it('menolak nomor yang bukan kontak aman',()=>expect(()=>whatsappUrl('javascript:alert(1)','Halo')).toThrow());
 it('menolak cabang yang tidak tersedia',()=>expect(feedbackSchema.safeParse({name:'Laila',branch:'unknown',message:'Pelayanan sangat baik'}).success).toBe(false));
 it('menerima saran dengan cabang valid',()=>expect(feedbackSchema.safeParse({name:'Laila',branch:'baruga',message:'Pelayanan sangat baik'}).success).toBe(true));
});
