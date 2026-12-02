import { createFileRoute, notFound } from '@tanstack/react-router';
import { ContentPage } from '@/components/ciatec/content-page';
import { services, pageHead } from '@/lib/ciatec';
export const Route = createFileRoute('/servicos/$slug')({loader:({params})=>{const service=services.find(s=>s.slug===params.slug);if(!service)throw notFound();return {title:service.title,description:service.description,image:service.image};},head:({loaderData})=>pageHead(loaderData?.title ?? 'Serviço indisponível',loaderData?.description ?? 'Conheça os serviços da CIATEC ENGENHARIA.'),component:Page});
function Page(){const service=Route.useLoaderData();return <ContentPage title={service.title} description={service.description} image={service.image}/>;}
