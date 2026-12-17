import {Suspense, useEffect, useState} from "react";

export default function PDFPageSkeleton() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PDFPage/>
        </Suspense>
    )
}

export function PDFPage() {

    const [pdfDataUrls, setPdfDataUrls] = useState<any[]>([])

    useEffect(() => {
        getPdfUrls().then((urls) => {
            setPdfDataUrls(urls)
        })
    }, [])

    return (
        <>
            <main className="flex h-full items-center justify-between flex-row p-2">
                {pdfDataUrls.map((pdf, i) => (
                    <div key={i} className="w-full h-full p-5">
                        <h2 className="text-lg font-semibold mb-5 uppercase tracking-wide shadow-md p-3 rounded">
                            {pdf.title}
                        </h2>
                        {/*<embed src={pdf.dataUrl} type="application/pdf" style={{ width: '100%', height: 'calc(100vh - 200px)' }}></embed>*/}
                        <object data={pdf.dataUrl} type="application/pdf"
                                style={{width: '100%', height: 'calc(100vh - 200px)'}}></object>
                    </div>
                ))}
            </main>
        </>
    )
}


async function getPdfUrls() {
    const fetchedLinks: { [key: string]: string } = await fetch("/api/pdf-links").then((response) => response.json())

    // PDFs are proxied through our API because the upstream server does not send CORS headers
    return Object.keys(fetchedLinks).map((key) => ({
        title: "Menu Plan " + key,
        dataUrl: `/api/pdf/${encodeURIComponent(key)}#zoom=100&view=FitW&toolbar=0`
    }));
}
