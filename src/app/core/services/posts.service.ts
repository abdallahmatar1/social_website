import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient);

  headers: object = {
    headers: {
      AUTHORIZATION: `Bearer ${localStorage.getItem('socialToken')} `,
    },
  };

  getAllposts(): Observable<any> {
    return this.httpClient.get('https://route-posts.routemisr.com/posts', this.headers);
  }
  createPost(data: object): Observable<any> {
    return this.httpClient.post('https://route-posts.routemisr.com/posts', data, this.headers);
  }
  getSinglepost(postId: string): Observable<any> {
    return this.httpClient.get(`https://route-posts.routemisr.com/posts/${postId}`, this.headers);
  }
  deletePost(postId: string): Observable<any> {
    return this.httpClient.delete(
      `https://route-posts.routemisr.com/posts/${postId}`,
      this.headers,
    );
  }
}
