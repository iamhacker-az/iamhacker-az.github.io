export type Post = { title: string; link: string; date: string; tags: string[]; description: string; image: string; minutes: number };
// Build zamanı səhifəyə yazılır, ona görə fetch lazım deyil (file:// ilə də işləyir)
export const usePosts = (): Post[] => (window as any).__posts || [];
export const day = (iso: string) => iso ? new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
