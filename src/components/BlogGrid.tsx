"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/2todrive-begeleider-traject-17-jarige-rijschool-specialisme.jpg": "/images/blog/2todrive-begeleider-traject-17-jarige-rijschool-specialisme-2.jpg",
    "/images/blog/aanhanger-rijbewijs-e-caravan-boottrailer-rijschool-specialisme.jpg": "/images/blog/aanhanger-rijbewijs-e-caravan-boottrailer-rijschool-specialisme-2.jpg",
    "/images/blog/adverteren-of-vindbaarheid-rijschool-budget.jpg": "/images/blog/adverteren-of-vindbaarheid-rijschool-budget-2.jpg",
    "/images/blog/ai-assistent-rijschool-een-dag.jpg": "/images/blog/ai-assistent-rijschool-een-dag-2.jpg",
    "/images/blog/ai-routing-proefles-prijsvraag-rijschool.jpg": "/images/blog/ai-routing-proefles-prijsvraag-rijschool-2.jpg",
    "/images/blog/ai-telefonist-trainen-rijschool.jpg": "/images/blog/ai-telefonist-trainen-rijschool-2.jpg",
    "/images/blog/am-rijbewijs-rijschool-scooter-jongeren-segment.jpg": "/images/blog/am-rijbewijs-rijschool-scooter-jongeren-segment-2.jpg",
    "/images/blog/antwoordservice-rijschool-kosten-mens-of-ai.jpg": "/images/blog/antwoordservice-rijschool-kosten-mens-of-ai-2.jpg",
    "/images/blog/antwoordservice-rijschool-uitbesteden-zelf-of-ai.jpg": "/images/blog/antwoordservice-rijschool-uitbesteden-zelf-of-ai-2.jpg",
    "/images/blog/avondoproepen-meten-rijschool-ai-telefonist.jpg": "/images/blog/avondoproepen-meten-rijschool-ai-telefonist-2.jpg",
    "/images/blog/belscript-rijschool-aanvraag-naar-inschrijving.jpg": "/images/blog/belscript-rijschool-aanvraag-naar-inschrijving-2.jpg",
    "/images/blog/bnor-cursus-begeleid-rijden-17-jarige-rijschool-specialisme.jpg": "/images/blog/bnor-cursus-begeleid-rijden-17-jarige-rijschool-specialisme-2.jpg",
    "/images/blog/chatbot-of-faq-pagina-rijschool-leads.jpg": "/images/blog/chatbot-of-faq-pagina-rijschool-leads-2.jpg",
    "/images/blog/chatbot-proefles-inplannen-rijschool.jpg": "/images/blog/chatbot-proefles-inplannen-rijschool-2.jpg",
    "/images/blog/concurrentieanalyse-rijschool.jpg": "/images/blog/concurrentieanalyse-rijschool-2.jpg",
    "/images/blog/cross-sell-rijschool-be-aanhanger-a-motor.jpg": "/images/blog/cross-sell-rijschool-be-aanhanger-a-motor-2.jpg",
    "/images/blog/dm-naar-proefles-reageren-social-berichten-rijschool.jpg": "/images/blog/dm-naar-proefles-reageren-social-berichten-rijschool-2.jpg",
    "/images/blog/examen-angst-coaching-rijschool.jpg": "/images/blog/examen-angst-coaching-rijschool-2.jpg",
    "/images/blog/facebook-ads-rijschool-lokaal-adverteren.jpg": "/images/blog/facebook-ads-rijschool-lokaal-adverteren-2.jpg",
    "/images/blog/facebook-rijschool-ouders-tweede-doelgroep.jpg": "/images/blog/facebook-rijschool-ouders-tweede-doelgroep-2.jpg",
    "/images/blog/geslaagde-leerlingen-posten-toestemming-privacy.jpg": "/images/blog/geslaagde-leerlingen-posten-toestemming-privacy-2.jpg",
    "/images/blog/gezakte-leerlingen-behouden-rijschool-switching-voorkomen.jpg": "/images/blog/gezakte-leerlingen-behouden-rijschool-switching-voorkomen-2.jpg",
    "/images/blog/google-ads-vs-seo-rijschool-meer-leerlingen.jpg": "/images/blog/google-ads-vs-seo-rijschool-meer-leerlingen-2.jpg",
    "/images/blog/google-bedrijfsprofiel-diensten-rijschool.jpg": "/images/blog/google-bedrijfsprofiel-diensten-rijschool-2.jpg",
    "/images/blog/google-bedrijfsprofiel-rijschool-vragen.jpg": "/images/blog/google-bedrijfsprofiel-rijschool-vragen-2.jpg",
    "/images/blog/google-reviews-rijschool-meer-leerlingen.jpg": "/images/blog/google-reviews-rijschool-meer-leerlingen-2.jpg",
    "/images/blog/hoe-ai-rijscholen-helpt.jpg": "/images/blog/hoe-ai-rijscholen-helpt-2.jpg",
    "/images/blog/hoe-ai-rijscholen-helpt.png": "/images/blog/hoe-ai-rijscholen-helpt-2.jpg",
    "/images/blog/inschrijfformulier-rijschool-website-minder-velden.jpg": "/images/blog/inschrijfformulier-rijschool-website-minder-velden-2.jpg",
    "/images/blog/instagram-contentkalender-rijschool.jpg": "/images/blog/instagram-contentkalender-rijschool-2.jpg",
    "/images/blog/instagram-reels-rijschool-formats.jpg": "/images/blog/instagram-reels-rijschool-formats-2.jpg",
    "/images/blog/intake-script-ai-telefonist-proefles-aanvraag.jpg": "/images/blog/intake-script-ai-telefonist-proefles-aanvraag-2.jpg",
    "/images/blog/kosten-per-lead-rijschool.jpg": "/images/blog/kosten-per-lead-rijschool-2.jpg",
    "/images/blog/lead-opvolging-rijschool-meer-leerlingen.jpg": "/images/blog/lead-opvolging-rijschool-meer-leerlingen-2.jpg",
    "/images/blog/leads-opvolgen-rijschool.jpg": "/images/blog/leads-opvolgen-rijschool-2.jpg",
    "/images/blog/leerling-historie-bijhouden-rijschool-crm.jpg": "/images/blog/leerling-historie-bijhouden-rijschool-crm-2.jpg",
    "/images/blog/leerling-komt-niet-opdagen-rijles.jpg": "/images/blog/leerling-komt-niet-opdagen-rijles-2.jpg",
    "/images/blog/leerlingvolgsysteem-rijschool-intake-rijbewijs.jpg": "/images/blog/leerlingvolgsysteem-rijschool-intake-rijbewijs-2.jpg",
    "/images/blog/lespakket-offerte-template-rijschool.jpg": "/images/blog/lespakket-offerte-template-rijschool-2.jpg",
    "/images/blog/lesuitval-rijschool-voorkomen.jpg": "/images/blog/lesuitval-rijschool-voorkomen-2.jpg",
    "/images/blog/lesuitval-rijschool-voorkomen.png": "/images/blog/lesuitval-rijschool-voorkomen-2.jpg",
    "/images/blog/live-chat-vs-ai-chatbot-rijschool-avondaanvragen.jpg": "/images/blog/live-chat-vs-ai-chatbot-rijschool-avondaanvragen-2.jpg",
    "/images/blog/lokale-seo-rijschool-paginas-per-stad.jpg": "/images/blog/lokale-seo-rijschool-paginas-per-stad-2.jpg",
    "/images/blog/meertalige-ai-telefonist-rijschool.jpg": "/images/blog/meertalige-ai-telefonist-rijschool-2.jpg",
    "/images/blog/motorrijbewijs-toevoegen-rijschool-rendement-valkuilen.jpg": "/images/blog/motorrijbewijs-toevoegen-rijschool-rendement-valkuilen-2.jpg",
    "/images/blog/nazorg-rijschool-na-het-rijbewijs.jpg": "/images/blog/nazorg-rijschool-na-het-rijbewijs-2.jpg",
    "/images/blog/negatieve-review-rijschool-ai-antwoord.jpg": "/images/blog/negatieve-review-rijschool-ai-antwoord-2.jpg",
    "/images/blog/negatieve-review-rijschool-reageren.jpg": "/images/blog/negatieve-review-rijschool-reageren-2.jpg",
    "/images/blog/nfc-reviewkaart-rijschool.jpg": "/images/blog/nfc-reviewkaart-rijschool-2.jpg",
    "/images/blog/nieuwe-instructeur-inwerken-rijschool.jpg": "/images/blog/nieuwe-instructeur-inwerken-rijschool-2.jpg",
    "/images/blog/no-shows-rijles-kosten-voorkomen.jpg": "/images/blog/no-shows-rijles-kosten-voorkomen-2.jpg",
    "/images/blog/no-shows-rijschool-gemiste-lessen.jpg": "/images/blog/no-shows-rijschool-gemiste-lessen-2.jpg",
    "/images/blog/ouder-communicatie-rijschool-voortgangsupdates.jpg": "/images/blog/ouder-communicatie-rijschool-voortgangsupdates-2.jpg",
    "/images/blog/planningsoftware-rijscholen-planning-niet-marketing.jpg": "/images/blog/planningsoftware-rijscholen-planning-niet-marketing-2.jpg",
    "/images/blog/prijzen-rijschool-website-pakket-of-losse-lessen.jpg": "/images/blog/prijzen-rijschool-website-pakket-of-losse-lessen-2.jpg",
    "/images/blog/proefles-conversie-rijschool.jpg": "/images/blog/proefles-conversie-rijschool-2.jpg",
    "/images/blog/proefles-rijschool-conversiemoment-inschrijving.jpg": "/images/blog/proefles-rijschool-conversiemoment-inschrijving-2.jpg",
    "/images/blog/review-strategie-rijschool.jpg": "/images/blog/review-strategie-rijschool-2.jpg",
    "/images/blog/review-timing-rijschool-welk-moment.jpg": "/images/blog/review-timing-rijschool-welk-moment-2.jpg",
    "/images/blog/reviews-rijschool-geslaagde-leerlingen.jpg": "/images/blog/reviews-rijschool-geslaagde-leerlingen-2.jpg",
    "/images/blog/rijbewijs-d-bus-touringcar-rijschool.jpg": "/images/blog/rijbewijs-d-bus-touringcar-rijschool-2.jpg",
    "/images/blog/rijbewijs-traject-7-communicatiemomenten.jpg": "/images/blog/rijbewijs-traject-7-communicatiemomenten-2.jpg",
    "/images/blog/rijbewijs-traject-leerlingen-vasthouden-rijschool.jpg": "/images/blog/rijbewijs-traject-leerlingen-vasthouden-rijschool-2.jpg",
    "/images/blog/rijschool-automatiseren-administratie.jpg": "/images/blog/rijschool-automatiseren-administratie-2.jpg",
    "/images/blog/rijschool-beginnen-2026-kosten-wrm-systemen.jpg": "/images/blog/rijschool-beginnen-2026-kosten-wrm-systemen-2.jpg",
    "/images/blog/rijschool-chatbot-functies-proefles-boeking-crm.jpg": "/images/blog/rijschool-chatbot-functies-proefles-boeking-crm-2.jpg",
    "/images/blog/rijschool-chatbot-trainen-eigen-data.jpg": "/images/blog/rijschool-chatbot-trainen-eigen-data-2.jpg",
    "/images/blog/rijschool-leads-opvolgen-meer-leerlingen.jpg": "/images/blog/rijschool-leads-opvolgen-meer-leerlingen-2.jpg",
    "/images/blog/rijschool-meerdere-instructeurs-planning-automatiseren.jpg": "/images/blog/rijschool-meerdere-instructeurs-planning-automatiseren-2.jpg",
    "/images/blog/rijschool-no-shows-rijlessen-voorkomen.jpg": "/images/blog/rijschool-no-shows-rijlessen-voorkomen-2.jpg",
    "/images/blog/rijschool-reviews-leerlingen-verzamelen.jpg": "/images/blog/rijschool-reviews-leerlingen-verzamelen-2.jpg",
    "/images/blog/rijschool-reviews-verzamelen-na-examen.jpg": "/images/blog/rijschool-reviews-verzamelen-na-examen-2.jpg",
    "/images/blog/rijschool-slagingspercentage-tonen-website-marketing.jpg": "/images/blog/rijschool-slagingspercentage-tonen-website-marketing-2.jpg",
    "/images/blog/rijschool-software-migreren-data-overzetten.jpg": "/images/blog/rijschool-software-migreren-data-overzetten-2.jpg",
    "/images/blog/rijschool-specialisatie-niche-omzet-vergelijking.jpg": "/images/blog/rijschool-specialisatie-niche-omzet-vergelijking-2.jpg",
    "/images/blog/rijschool-specialiseren-breed-aanbod.jpg": "/images/blog/rijschool-specialiseren-breed-aanbod-2.jpg",
    "/images/blog/rijschool-starten-2026-eerste-50-leerlingen.jpg": "/images/blog/rijschool-starten-2026-eerste-50-leerlingen-2.jpg",
    "/images/blog/rijschool-vindbaar-chatgpt-ai-search.jpg": "/images/blog/rijschool-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/rijschool-zichtbaar-nieuw-werkgebied.jpg": "/images/blog/rijschool-zichtbaar-nieuw-werkgebied-2.jpg",
    "/images/blog/samenwerken-als-rijschool-partners.png": "/images/blog/samenwerken-als-rijschool-partners-2.png",
    "/images/blog/schema-markup-rijschool-ai-velden.jpg": "/images/blog/schema-markup-rijschool-ai-velden-2.jpg",
    "/images/blog/seo-rijschool-meer-leerlingen.jpg": "/images/blog/seo-rijschool-meer-leerlingen-2.jpg",
    "/images/blog/seo-uitbesteden-rijschool-bureau-freelancer-zelf.jpg": "/images/blog/seo-uitbesteden-rijschool-bureau-freelancer-zelf-2.jpg",
    "/images/blog/slagingspercentage-onder-gemiddeld-rijschool.jpg": "/images/blog/slagingspercentage-onder-gemiddeld-rijschool-2.jpg",
    "/images/blog/slagingspercentage-rijschool-verhogen.jpg": "/images/blog/slagingspercentage-rijschool-verhogen-2.jpg",
    "/images/blog/slagingspercentage-rijschool-verhogen.png": "/images/blog/slagingspercentage-rijschool-verhogen-2.jpg",
    "/images/blog/social-media-resultaat-meten-rijschool.jpg": "/images/blog/social-media-resultaat-meten-rijschool-2.jpg",
    "/images/blog/social-media-rijscholen-leerlingen.jpg": "/images/blog/social-media-rijscholen-leerlingen-2.jpg",
    "/images/blog/social-media-rijscholen-leerlingen.png": "/images/blog/social-media-rijscholen-leerlingen-2.jpg",
    "/images/blog/social-media-rijschool-meer-leerlingen.jpg": "/images/blog/social-media-rijschool-meer-leerlingen-2.jpg",
    "/images/blog/t-rijbewijs-trekker-rijschool-specialisme.jpg": "/images/blog/t-rijbewijs-trekker-rijschool-specialisme-2.jpg",
    "/images/blog/tiktok-rijschool-video-formats-proeflessen.jpg": "/images/blog/tiktok-rijschool-video-formats-proeflessen-2.jpg",
    "/images/blog/vakantiestop-rijschool-leerlingen-terughalen.jpg": "/images/blog/vakantiestop-rijschool-leerlingen-terughalen-2.jpg",
    "/images/blog/vindbaarheid-rijschool-meer-leerlingen.jpg": "/images/blog/vindbaarheid-rijschool-meer-leerlingen-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-rijschool-proeflessen.jpg": "/images/blog/voice-ai-vs-voicemail-rijschool-proeflessen-2.jpg",
    "/images/blog/vrachtwagen-rijbewijs-c-c1-rijschool-toevoegen.jpg": "/images/blog/vrachtwagen-rijbewijs-c-c1-rijschool-toevoegen-2.jpg",
    "/images/blog/vriendenkorting-rijschool-structureer-referrals.jpg": "/images/blog/vriendenkorting-rijschool-structureer-referrals-2.jpg",
    "/images/blog/wachtlijst-automatiseren-rijschool.jpg": "/images/blog/wachtlijst-automatiseren-rijschool-2.jpg",
    "/images/blog/wachttijd-communiceren-rijschool-vol.jpg": "/images/blog/wachttijd-communiceren-rijschool-vol-2.jpg",
    "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-rijschool.jpg": "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-rijschool-2.jpg",
    "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-rijschool.png": "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-rijschool-2.jpg",
    "/images/blog/welk-kanaal-eerst-rijschool-weinig-tijd.jpg": "/images/blog/welk-kanaal-eerst-rijschool-weinig-tijd-2.jpg",
    "/images/blog/welke-vragen-rijschool-chatbot-beantwoorden.jpg": "/images/blog/welke-vragen-rijschool-chatbot-beantwoorden-2.jpg",
    "/images/blog/whatsapp-chatbot-rijschool-avondaanvragen.jpg": "/images/blog/whatsapp-chatbot-rijschool-avondaanvragen-2.jpg",
    "/images/blog/whatsapp-flow-rijschool-aanvraag-tot-review.jpg": "/images/blog/whatsapp-flow-rijschool-aanvraag-tot-review-2.jpg",
    "/images/blog/wrm-keurmerk-tonen-rijschool-website-trust-signalen.jpg": "/images/blog/wrm-keurmerk-tonen-rijschool-website-trust-signalen-2.jpg",
    "/images/blog/zelfrijdende-autos-rijscholen.jpg": "/images/blog/zelfrijdende-autos-rijscholen-2.jpg",
    "/images/blog/zoekposities-lezen-rijschool-search-console.jpg": "/images/blog/zoekposities-lezen-rijschool-search-console-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
