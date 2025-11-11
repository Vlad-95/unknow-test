import { httpClient } from './httpClient/httpClient';

export function getDocs(query?: string) {
  return httpClient.get('/user/docs', { params: { search: query } });
}
