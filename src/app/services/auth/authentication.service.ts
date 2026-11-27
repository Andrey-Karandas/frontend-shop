import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserModel } from '@app/models/user.model';
import { Observable } from 'rxjs';

@Injectable({providedIn : 'root'})
export class AuthenticationService {
  private readonly apiUrl = 'https://localhost:7216/api/customers';
  private readonly http = inject(HttpClient);

  createUser(newUser: UserModel): Observable<number> {
    return this.http.post<number>(this.apiUrl, newUser);
  }
}
