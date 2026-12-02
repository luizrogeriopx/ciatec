import { Link } from '@tanstack/react-router';
import { services } from '@/lib/ciatec';
export function ServiceGrid() {
 return <div className="service-grid">{services.map(service => <Link className="service-tile" to="/servicos/$slug" params={{slug:service.slug}} key={service.slug}><img src={service.image} alt=""/><div className="service-shade"/><div className="service-label"><service.icon strokeWidth={1.5}/><h2>{service.title}</h2></div></Link>)}</div>;
}
