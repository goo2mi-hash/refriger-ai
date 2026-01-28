import RecipeDetailClient from "@/components/recipe-detail-client"

export async function generateStaticParams() {
    return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export default async function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    return <RecipeDetailClient id={resolvedParams.id} />
}
