import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private url = 'https://faker-api.milki.space/companies?page=1&per_page=100&sort_by=id&sort_order=asc';

  constructor(private http: HttpClient) {}

  getCompanies(): Observable<{ data: any[] }> {
    return this.http.get<{ data: any[] }>(this.url);
  }
}
