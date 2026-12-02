import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/ciatec/content-page';
import { pageHead } from '@/lib/ciatec';
export const Route = createFileRoute('/blog')({head:()=>pageHead('Blog','Novidades sobre engenharia, manutenção e tecnologia da CIATEC ENGENHARIA.'),component:Page});
function Page(){return <ContentPage title="Blog" description="Engenharia, tecnologia e eficiência para empresas e indústrias."><p>Em breve, novidades e conteúdos da CIATEC ENGENHARIA.</p></ContentPage>;}
