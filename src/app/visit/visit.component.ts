import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VisitService } from '../shared/visit.service';
import { PatientService } from '../shared/patient.service';

@Component({
  selector: 'app-visit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './visit.component.html',
  styleUrl: './visit.component.css',
})
export class VisitComponent implements OnInit {

  visits: any[] = [];
  patients: any[] = [];

  selectedVisit: any = null;

  visitForm = {
    patientId: '',
    date: '',
    diagnosis: '',
    doctor: ''
  };

  constructor(
    private visitService: VisitService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.loadVisits();
    this.loadPatients();
  }

  loadVisits() {
    this.visitService.getVisits().subscribe({
      next: (res: any) => this.visits = res.data,
      error: err => console.error('Visit hiba', err)
    });
  }

  loadPatients() {
    this.patientService.getPatients().subscribe({
      next: (res: any) => this.patients = res.data,
      error: err => console.error('Patient hiba', err)
    });
  }

  saveVisit() {
    if (this.selectedVisit) {
      this.visitService.updateVisit(this.selectedVisit.id, this.visitForm).subscribe(() => {
        this.resetForm();
        this.loadVisits();
      });
    } else {
      this.visitService.createVisit(this.visitForm).subscribe(() => {
        this.resetForm();
        this.loadVisits();
      });
    }
  }

  editVisit(visit: any) {
    this.selectedVisit = visit;
    this.visitForm = {
      patientId: visit.patientId,
      date: visit.date.substring(0, 10),
      diagnosis: visit.diagnosis,
      doctor: visit.doctor
    };
  }

  deleteVisit(id: number) {
    if (confirm('Biztos törlöd?')) {
      this.visitService.deleteVisit(id).subscribe(() => this.loadVisits());
    }
  }

  resetForm() {
    this.selectedVisit = null;
    this.visitForm = {
      patientId: '',
      date: '',
      diagnosis: '',
      doctor: ''
    };
  }
}
