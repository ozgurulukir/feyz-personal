import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getRecords } from '@/utils/airtable'
import Page from '@/components/page'
import { DATA_PER_PAGE } from '@/utils/const'
import { withExportFallback } from '@/utils/static-params'
import { AirtableRecord } from '@/types/airtable'

export const revalidate = 21600 // 6 hours

export async function generateStaticParams() {
  const data: AirtableRecord[] = await getRecords({})
  const flattenTags = data.flatMap((item) =>
    Array.isArray(item.fields?.tags) ? item.fields.tags : []
  )
  const uniqTags = [...new Set(flattenTags)].filter(Boolean)
  const params = uniqTags.map((tag) => ({ tag }))
  return withExportFallback(params, { tag: '__none__' })
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const { tag } = await params
  return {
    title: tag,
    description: `${tag} etiketine ait içerikler`
  }
}

export default async function Tag({
  params
}: {
  params: Promise<{ tag: string }>
}) {
  const { tag } = await params
  const data: AirtableRecord[] = await getRecords({})
  const dataFilterByTag = data.filter(
    (item) => Array.isArray(item.fields?.tags) && item.fields.tags.includes(tag)
  )

  if (dataFilterByTag.length === 0) {
    notFound()
  }

  const filterData = dataFilterByTag.slice(0, DATA_PER_PAGE)

  return (
    <Page
      rawData={data}
      data={filterData}
      totalData={dataFilterByTag.length}
      tag={tag}
    />
  )
}
