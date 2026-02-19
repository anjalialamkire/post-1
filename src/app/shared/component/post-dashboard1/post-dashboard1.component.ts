import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../model/post';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post-dashboard1',
  templateUrl: './post-dashboard1.component.html',
  styleUrls: ['./post-dashboard1.component.scss']
})
export class PostDashboard1Component implements OnInit {

postArr : Array<Ipost> = []

  constructor( private _postService : PostService) { }

  ngOnInit(): void {
  this.getpost()
  this.getAddPost()
  this.getRemovePost()
  this.getUpdatePost()
  

  }

  getUpdatePost(){
    this._postService.updatePostObs$
    .subscribe(post =>{
      let getIndex = this.postArr.findIndex(p => p.UserId === post.UserId)
      this.postArr[getIndex]= post
    })
  }

  getRemovePost(){
    this._postService.removePostObs$
  .subscribe(id =>{
    let getIndex = this.postArr.findIndex(p =>p.id === id)
    this.postArr.splice(getIndex,1)
  })
  }

  getAddPost(){
    this._postService.newPostObj$
    .subscribe({
      next: (newPost) => {
        this.postArr.unshift(newPost);  
      }
    })
  }
getpost(){
  this._postService.fetchPost()
       .subscribe({
        next : data =>{
          this.postArr = data
        },
        error: err =>{
          console.log(err);
          
        }
       })
  }
}

 
