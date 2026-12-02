import { createFileRoute } from '@tanstack/react-router';
import { MapPin } from 'lucide-react';
import { ContentPage } from '@/components/ciatec/content-page';
import { pageHead, address, phone, whatsapp } from '@/lib/ciatec';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);

export const Route = createFileRoute('/contato')({ head: () => pageHead('Contato', `Fale com a CIATEC ENGENHARIA pelo WhatsApp ${phone} ou visite nosso endereço: ${address}.`), component: Page });

function Page() {
 return <ContentPage title="Fale com a CIATEC" description="Converse com nossa equipe sobre as necessidades da sua empresa.">
  <h2>WhatsApp</h2>
  <p className="contact-number">{phone}</p>
  <h2>Endereço</h2>
  <p className="contact-address"><MapPin /><span>{address}</span></p>
  <p><a className="contact-map" href={mapsUrl} target="_blank" rel="noopener noreferrer">Ver rota no mapa</a></p>
  <p><a className="contact-map" href={whatsapp} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a></p>
 </ContentPage>;
}
