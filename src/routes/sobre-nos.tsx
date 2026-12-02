import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/ciatec/content-page';
import { pageHead } from '@/lib/ciatec';
import building from '@/assets/ciatec-fachada.png.asset.json';
export const Route = createFileRoute('/sobre-nos')({head:()=>pageHead('Sobre Nós','Conheça a CIATEC ENGENHARIA e suas soluções em engenharia, tecnologia e manutenção para empresas e indústrias.'),component:Page});
function Page(){return <ContentPage title="Sobre a CIATEC ENGENHARIA" description="Engenharia, tecnologia e manutenção para manter sua operação funcionando com eficiência, segurança e economia." image={building.url}><h2>Soluções integradas para sua empresa</h2><p>Atendemos empresas, indústrias, hospitais, condomínios e instituições com soluções personalizadas, atendimento ágil e equipe técnica qualificada.</p></ContentPage>;}
