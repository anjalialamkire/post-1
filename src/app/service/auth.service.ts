import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private  isLoadingSub$ :BehaviorSubject <boolean>= new BehaviorSubject(false)

  isLoadingObs$ :Observable<boolean>= this.isLoadingSub$.asObservable() // as a observable
  constructor() { }

  setLoadingStatus(status:boolean){
    this.isLoadingSub$.next(status)
  }
}
