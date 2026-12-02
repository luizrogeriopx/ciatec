import { Link, useRouterState } from '@tanstack/react-router';
import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from './whatsapp-icon';
import logo from '@/assets/ciatec-logo-completo.png.asset.json';
import { services, whatsapp } from '@/lib/ciatec';
export function Header() {
 const [open, setOpen] = useState(false);
 const [dropdown, setDropdown] = useState(false);
 const path = useRouterState({ select: s => s.location.pathname });
 return <header className="site-header"><div className="header-inner">
  <Link to="/" aria-label="CIATEC Engenharia — início" onClick={() => setOpen(false)}><img className="brand-logo" src={logo.url} alt="CIATEC Engenharia" /></Link>
  <nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Navegação principal">
   <Link to="/" className={path === '/' ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Home</Link>
   <Link to="/sobre-nos" className={path === '/sobre-nos' ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Sobre Nós</Link>
   <div className="services-menu" onMouseEnter={() => setDropdown(true)} onMouseLeave={() => setDropdown(false)}>
    <Button variant="ghost" className="nav-link" aria-expanded={dropdown} onClick={() => setDropdown(!dropdown)}>Serviços <ChevronDown size={15}/></Button>
    {dropdown && <div className="services-dropdown">{services.map(s => <Link key={s.slug} to="/servicos/$slug" params={{slug:s.slug}} onClick={() => {setDropdown(false);setOpen(false);}}>{s.title}</Link>)}</div>}
   </div>
   <Link to="/projetos" className={path === '/projetos' ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Projetos</Link>
   <Link to="/blog" className={path === '/blog' ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Blog</Link>
   <Link to="/contato" className={path === '/contato' ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Contato</Link>
  </nav>
  <Button asChild variant="contact" className="header-contact"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/><span>(62) 99447-9293</span></a></Button>
  <Button variant="ghost" size="icon" className="mobile-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</Button>
 </div></header>;
}
