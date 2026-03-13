import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';

@Component({
  selector: 'app-feedcontent',
  imports: [],
  templateUrl: './feedcontent.component.html',
  styleUrl: './feedcontent.component.css',
})
export class FeedcontentComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  postsList: Posts[] = [];
  userId: string = '';
  saveFile?: File;
  imgUrl: string | ArrayBuffer | null | undefined;
  ngOnInit(): void {
    this.getAllPostsData();
    this.userId = JSON.parse(localStorage.getItem('socialUser')!)?._id;
  }

  changeImage(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files) {
      console.log(input.files[0]);
      this.saveFile = input.files[0];
      // show file html
      const fileReader = new FileReader();
      fileReader.readAsDataURL(this.saveFile);
      fileReader.onload = (e: ProgressEvent<FileReader>) => {
        this.imgUrl = e.target?.result;
      };
    }
  }

  getAllPostsData(): void {
    this.postsService.getAllposts().subscribe({
      next: (res) => {
        this.postsList = res.data.posts;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  removeImage(): void {
    this.imgUrl = null;
  }
}
