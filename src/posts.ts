import { getCollection, type CollectionEntry } from 'astro:content';

export async function publishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export const tagPath = (tag: string) => '/tags/' + encodeURIComponent(tag) + '/';

const otherSection = { id: 'other', label: '其他文章', tag: '' };

export const sections = [
  { id: 'start', label: '工具入门', tag: '入门教程' },
  { id: 'relay', label: '中转站接入', tag: '中转站接入' },
  otherSection,
];

export function sectionFor(tags: string[]) {
  return sections.find(section => tags.includes(section.tag)) ?? otherSection;
}

export function bySeriesOrder(a: CollectionEntry<'posts'>, b: CollectionEntry<'posts'>) {
  const last = Number.MAX_SAFE_INTEGER;
  return (a.data.seriesOrder ?? last) - (b.data.seriesOrder ?? last);
}
