import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PatientService {

  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  // READ - összes páciens
  getPatients() {
    return this.http.get<any[]>(`${this.apiUrl}/patients`);
  }

  // READ - egy páciens ID-ja alapján
  getPatientById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/patients/${id}`);
  }

  // CREATE
  createPatient(patient: any) {
    return this.http.post(`${this.apiUrl}/patients`, patient);
  }

  // UPDATE
  updatePatient(id: number, patient: any) {
    return this.http.put(`${this.apiUrl}/patients/${id}`, patient);
  }

  // DELETE
  deletePatient(id: number) {
    return this.http.delete(`${this.apiUrl}/patients/${id}`);
  }
}
