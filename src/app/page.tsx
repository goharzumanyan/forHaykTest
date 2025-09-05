import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { generateMetadata } from "@/helpers/methods";
export { generateMetadata };

export default async function Home({
                                       searchParams,
                                   }: {
    searchParams: Promise<{ id?: string; lang?: string; type?: string }>;
}) {
    const resolvedSearchParams = await searchParams;
    const id = resolvedSearchParams.id;
    const lang = resolvedSearchParams.lang || "";

    const headersList = await headers();
    const fullUrl = headersList.get("x-full-url") || "";


    if (id) {
        if (fullUrl.includes('statement')) {
            redirect(`/${lang}/statement?id=${id}`);
        } else {
            redirect(`/payment?id=${id}`);
        }
    }

    return null;
}