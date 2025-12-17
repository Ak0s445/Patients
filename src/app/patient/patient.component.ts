import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../shared/patient.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css',
})
export class PatientComponent implements OnInit {

  patients: any[] = [];

 
  formPatient: any = this.emptyPatient();


  isEditMode = false;

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  emptyPatient() {
    return {
      id: null,
      name: '',
      birthDate: '',
      socialNumber: '',
      phone: ''
    };
  }

  loadPatients() {
    this.patientService.getPatients().subscribe({
      next: (res: any) => this.patients = res.data,
      error: err => console.error(err)
    });
  }

  // CREATE
  addPatient() {
    this.patientService.createPatient(this.formPatient).subscribe({
      next: () => {
        this.loadPatients();
        this.resetForm();
      },
      error: err => console.error(err)
    });
  }

 
  editPatient(patient: any) {
    this.isEditMode = true;
    this.formPatient = { ...patient }; 
  }


  updatePatient() {
    this.patientService
      .updatePatient(this.formPatient.id, this.formPatient)
      .subscribe({
        next: () => {
          this.loadPatients();
          this.resetForm();
        },
        error: err => console.error(err)
      });
  }

  
  deletePatient(id: number) {
    if (!confirm('Biztosan törlöd?')) return;

    this.patientService.deletePatient(id).subscribe({
      next: () => this.loadPatients(),
      error: err => console.error(err)
    });
  }

  resetForm() {
    this.isEditMode = false;
    this.formPatient = this.emptyPatient();
  }
}
