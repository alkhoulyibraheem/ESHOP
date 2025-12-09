import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contact',
  imports: [MatButton],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  baseUrl = environment.APIUrl;
  private http = inject(HttpClient);
  cd = inject(ChangeDetectorRef);
  validtionerrors?: string[];

  get404Error() {
    this.http.get(this.baseUrl + 'exception/notfound').subscribe({
      next: (response) => console.log(response),
      error: (error) => console.log(error),
    });
  }

  get400Error() {
    this.http.get(this.baseUrl + 'Exception/badrequest').subscribe({
      next: (response) => console.log(response),
      error: (error) => console.log(error),
    });
  }

  get401Error() {
    this.http.get(this.baseUrl + 'exception/unauthorized').subscribe({
      next: (response) => console.log(response),
      error: (error) => console.log(error),
    });
  }

  get500Error() {
    this.http.get(this.baseUrl + 'exception/internalerror').subscribe({
      next: (response) => console.log(response),
      error: (error) => console.log(error),
    });
  }

  get400ValidationError() {
    this.http.post(this.baseUrl + 'exception/validationerror', {}).subscribe({
      next: (response) => {
        console.log(response);
      },
        
      error: (error) => {
        this.validtionerrors = error;
      },
    });
  }
}
