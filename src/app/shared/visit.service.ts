import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class VisitService {

  private apiUrl = 'http://localhost:8000/api/visits';

  constructor(private http: HttpClient) {}

  // READ – összes visit
  getVisits() {
    return this.http.get<any>(this.apiUrl);
  }

  // CREATE
  createVisit(visit: any) {
    return this.http.post(this.apiUrl, visit);
  }

  // UPDATE
  updateVisit(id: number, visit: any) {
    return this.http.put(`${this.apiUrl}/${id}`, visit);
  }

  // DELETE
  deleteVisit(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
