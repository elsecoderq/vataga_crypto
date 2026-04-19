import { fetchApi } from './base';

interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  imageUrl?: string;
}

export const newsApi = {
  getNews: (category?: string, lang: string = 'EN'): Promise<NewsArticle[]> => {
    const params = new URLSearchParams({ lang });
    if (category) {
      params.append('category', category);
    }
    return fetchApi<NewsArticle[]>(`/news?${params.toString()}`);
  },

  searchNews: (query: string): Promise<NewsArticle[]> => {
    return fetchApi<NewsArticle[]>(`/news/search?q=${encodeURIComponent(query)}`);
  },
};
