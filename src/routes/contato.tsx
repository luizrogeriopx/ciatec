import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/ciatec/content-page';
import { pageHead } from '@/lib/ciatec';
export const Route = createFileRoute('/contato')({head:()=>pageHead('Contato','Fale com a CIATEC ENGENHARIA pelo WhatsApp (62) 99447-9293 e solicite um orçamento.'),component:Page});
function Page(){return <ContentPage title="Fale com a CIATEC" description="Converse com nossa equipe sobre as necessidades da sua empresa."><h2>WhatsApp</h2><p className="contact-number">(62) 99447-9293</p></ContentPage>;}
