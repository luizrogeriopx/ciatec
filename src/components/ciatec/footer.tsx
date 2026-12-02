import { Link } from '@tanstack/react-router';
import { MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from './whatsapp-icon';
import logo from '@/assets/ciatec-logo-completo.png.asset.json';
import { address, phone, services, whatsapp } from '@/lib/ciatec';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);

export function Footer() {
 const year = new Date().getFullYear();
 return <footer className="site-footer">
  <div className="footer-inner">
   <div className="footer-brand">
    <img className="footer-logo" src={logo.url} alt="CIATEC Engenharia" />
    <p>Engenharia, tecnologia e manutenção para manter sua operação funcionando com eficiência, segurança e economia.</p>
   </div>
   <nav className="footer-col" aria-label="Serviços">
    <h2>Serviços</h2>
    {services.map(s => <Link key={s.slug} to="/servicos/$slug" params={{ slug: s.slug }}>{s.title}</Link>)}
   </nav>
   <nav className="footer-col" aria-label="Institucional">
    <h2>Institucional</h2>
    <Link to="/sobre-nos">Sobre Nós</Link>
    <Link to="/projetos">Projetos</Link>
    <Link to="/blog">Blog</Link>
    <Link to="/contato">Contato</Link>
   </nav>
   <div className="footer-col footer-contact">
    <h2>Contato</h2>
    <p className="footer-line"><MapPin /><span>{address}</span></p>
    <a className="footer-line" href={whatsapp} target="_blank" rel="noopener noreferrer"><Phone /><span>{phone}</span></a>
    <a className="footer-line" href={mapsUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span>Solicitar orçamento</span></a>
   </div>
  </div>
  <div className="footer-bottom"><div className="footer-bottom-inner"><span>© {year} CIATEC ENGENHARIA — Todos os direitos reservados.</span><span>Trindade · GO</span></div></div>
 </footer>;
}
