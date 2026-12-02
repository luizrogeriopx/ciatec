import { Snowflake, Thermometer, Sun, Cctv, Settings, HardHat } from 'lucide-react';
import climatizacao from '@/assets/climatizacao.webp.asset.json';
import refrigeracao from '@/assets/refrigeracao.webp.asset.json';
import solar from '@/assets/energia-solar.webp.asset.json';
import seguranca from '@/assets/seguranca.webp.asset.json';
import automacao from '@/assets/automacao.webp.asset.json';
import terceirizados from '@/assets/terceirizados.webp.asset.json';
export const whatsapp = 'https://wa.me/5562994479293';
export const phone = '(62) 99447-9293';
export const address = 'Rua Hidrolândia Qd. 23 Lt. 24, Setor Maisa 1, Trindade - GO';
export const services = [
 { slug: 'climatizacao', title: 'Ar-condicionado e Climatização', image: climatizacao.url, icon: Snowflake, description: 'Soluções em climatização para ambientes empresariais e industriais, com foco em conforto, eficiência e segurança.' },
 { slug: 'refrigeracao', title: 'Refrigeração Comercial e Industrial', image: refrigeracao.url, icon: Thermometer, description: 'Soluções de refrigeração para manter a operação de empresas e indústrias funcionando com eficiência e confiabilidade.' },
 { slug: 'energia-solar', title: 'Energia Solar Fotovoltaica', image: solar.url, icon: Sun, description: 'Energia solar fotovoltaica para empresas e indústrias que buscam eficiência energética e economia.' },
 { slug: 'seguranca', title: 'Segurança Eletrônica', image: seguranca.url, icon: Cctv, description: 'Soluções de segurança eletrônica para proteger instalações e acompanhar a operação com tranquilidade.' },
 { slug: 'automacao', title: 'Automação Industrial', image: automacao.url, icon: Settings, description: 'Tecnologia e automação para tornar processos industriais mais eficientes, seguros e confiáveis.' },
 { slug: 'terceirizados', title: 'Serviços Terceirizados', image: terceirizados.url, icon: HardHat, description: 'Suporte técnico e serviços personalizados para atender às necessidades da sua operação.' },
];
export function pageHead(title: string, description: string) {
 return { meta: [{ title: `${title} | CIATEC ENGENHARIA` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | CIATEC ENGENHARIA` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
