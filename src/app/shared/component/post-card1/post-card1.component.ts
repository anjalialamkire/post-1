import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../model/post';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post-card1',
  templateUrl: './post-card1.component.html',
  styleUrls: ['./post-card1.component.scss']
})
export class PostCard1Component implements OnInit {

@Input() postObj !: Ipost



  constructor(
   private _matDialog :MatDialog,
   private _postService :PostService
  ) { }

  ngOnInit(): void {
  }

  
onRemove(){
  let matConfig = new MatDialogConfig()
  matConfig.width = '400px'

  matConfig.data = `Are You Sure,You Want To Remove The Post With Id ${this.postObj.id}`

  let matRef = this._matDialog.open(GetConfirmComponent,matConfig)
  matRef.afterClosed()
  .pipe(
    filter(res => res === true),
      switchMap(() =>{
           return this._postService.removePost(this.postObj.id)
      })
  )
  .subscribe({
    next: data =>{
      console.log(data);
      
     this._postService.setRemovePostId(this.postObj.id)
    }
  })

}

 onEdit(){
  this._postService.setEditPost(this.postObj)
 }
}
