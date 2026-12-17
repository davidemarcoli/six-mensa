import {NextRequest, NextResponse} from "next/server";

// Proxies the menu plan PDFs so the browser can load them same-origin
// (the upstream server does not send CORS headers).
export async function GET(_req: NextRequest, {params}: { params: Promise<{ key: string }> }) {
    const {key} = await params;

    const links: Record<string, string> = await fetch(process.env.API_URL + "pdf-links", {
        next: {revalidate: 60 * 60},
    }).then((response) => response.json());

    const url = links[key];
    if (!url) {
        return NextResponse.json({error: "Unknown PDF"}, {status: 404});
    }

    const upstream = await fetch(url, {next: {revalidate: 60 * 60 * 4}});
    if (!upstream.ok) {
        return NextResponse.json({error: "Failed to fetch PDF"}, {status: 502});
    }

    return new NextResponse(await upstream.arrayBuffer(), {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `inline; filename="menueplan_${key.toLowerCase()}.pdf"`,
            "Cache-Control": "public, max-age=3600, s-maxage=14400",
        },
    });
}
