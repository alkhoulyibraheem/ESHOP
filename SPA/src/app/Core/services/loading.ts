import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Loading {
  private _loading = new BehaviorSubject<boolean>(false);
  Loading = this._loading.asObservable();

  private busyRequestCount = 0;

  Busy() {
    this.busyRequestCount++;
    this._loading.next(true);
  }

  Idle() {
    this.busyRequestCount--;
    if (this.busyRequestCount <= 0) {
      this.busyRequestCount = 0;
      this._loading.next(false);
      console.log('Loading is done');
    }
  }
}
