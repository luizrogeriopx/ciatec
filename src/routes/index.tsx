import { createFileRoute } from '@tanstack/react-router';
import { ArrowRight, Building2, ShieldCheck, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/ciatec/whatsapp-icon';
import { ServiceGrid } from '@/components/ciatec/service-grid';
import building from '@/assets/ciatec-fachada.png.asset.json';
import { pageHead, whatsapp } from '@/lib/ciatec';
export const Route = createFileRoute('/')({ head: () => pageHead('Soluções Integradas para Empresas e Indústrias','Engenharia, tecnologia e manutenção com eficiência, segurança e economia. Conheça as soluções da CIATEC ENGENHARIA.'), component: Index });
function Index() {
 return <main><section className="home-hero" aria-label="CIATEC Engenharia"><img className="hero-photo" src={building.url} alt="Fachada ilustrativa da CIATEC Engenharia"/><div className="hero-swoosh hero-swoosh-outer"/><div className="hero-swoosh hero-swoosh-inner"/><div className="hero-content"><p className="eyebrow">CIATEC ENGENHARIA</p><h1>Soluções Integradas<br/>para Empresas e Indústrias</h1><p className="hero-description">Engenharia, tecnologia e manutenção<br className="desktop-break"/> para manter sua operação funcionando<br className="desktop-break"/> com eficiência, segurança e economia.</p><Button asChild variant="hero"><a href={whatsapp+'?text='+encodeURIComponent('Olá! Gostaria de solicitar um orçamento para minha empresa.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>Solicitar Orçamento<ArrowRight/></a></Button></div></section>
 <section className="home-services" aria-label="Nossos serviços"><ServiceGrid/></section>
 <section className="trust-band" aria-label="Atendimento e diferenciais"><div className="audience"><Building2 strokeWidth={1.6}/><div><h2>Atendemos:</h2><p>Empresas <span>•</span> Indústrias <span>•</span> Hospitais<br/>Condomínios <span>•</span> Instituições</p></div></div><div className="benefits"><ShieldCheck strokeWidth={1.6}/><div><h2>Por que escolher a CIATEC?</h2><ul><li><Check/>Equipe técnica qualificada</li><li><Check/>Atendimento ágil</li><li><Check/>Soluções personalizadas</li><li><Check/>Qualidade e confiabilidade</li></ul></div></div></section>
 </main>;
}
