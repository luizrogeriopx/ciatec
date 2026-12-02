import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from './whatsapp-icon';
import { whatsapp } from '@/lib/ciatec';
export function ContentPage({title,description,image,children}:{title:string;description:string;image?:string;children?:React.ReactNode}) {
 return <main className="content-page"><section className="content-heading"><p className="eyebrow">CIATEC ENGENHARIA</p><h1>{title}</h1><p>{description}</p></section>{image && <img className="content-image" src={image} alt={title}/>}<div className="content-body">{children}<Button asChild variant="contact"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>Solicitar Orçamento<ArrowRight/></a></Button></div></main>;
}
