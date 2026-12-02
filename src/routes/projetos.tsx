import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/ciatec/content-page';
import { pageHead } from '@/lib/ciatec';
export const Route = createFileRoute('/projetos')({head:()=>pageHead('Projetos','Soluções de engenharia da CIATEC para as necessidades da sua empresa.'),component:Page});
function Page(){return <ContentPage title="Projetos" description="Engenharia e tecnologia alinhadas às necessidades de cada operação."><p>Nosso portfólio será apresentado em breve. Converse com nossa equipe sobre o seu projeto.</p></ContentPage>;}
