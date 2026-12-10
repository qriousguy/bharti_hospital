export const DEFAULT_BLOG_COVER_IMAGE =
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600";

export function blogCoverImage(coverImage?: string | null): string {
  const trimmed = coverImage?.trim();
  return trimmed ? trimmed : DEFAULT_BLOG_COVER_IMAGE;
}