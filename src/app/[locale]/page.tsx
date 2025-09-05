import { redirect } from "next/navigation";
import {headers} from "next/headers";
import { generateMetadata } from "@/helpers/methods";

export { generateMetadata };

export default async function LocalHomePage({
                                       searchParams,
                                   }: {
    searchParams: Promise<{ id?: string; lang?: string; type?: string }>;
}) {
    const resolvedSearchParams = await searchParams;
    const id = resolvedSearchParams.id;
    const lang = resolvedSearchParams.lang || "hy";

    const headersList = await headers();
    const fullUrl = headersList.get("x-full-url") || "";

    if (id) {
        if (fullUrl.includes('statement')) {
            redirect(`/${lang}/statement?id=${id}`);
        } else {
            redirect(`/${lang}/payment?id=${id}`);
        }
    }

    return null;
}