import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { CandidateService } from '../../services/candidate.service';
import { Candidate } from '../../models/candidate.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-candidate-table',
  templateUrl: './candidate-table.component.html',
  styleUrls: ['./candidate-table.component.scss']
})
export class CandidateTableComponent implements OnInit {
  displayedColumns: string[] = ['name', 'surname', 'seniority', 'years', 'availability', 'actions'];
  dataSource: MatTableDataSource<Candidate>;
  isLoading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private candidateService: CandidateService,
    private snackBar: MatSnackBar
  ) {
    this.dataSource = new MatTableDataSource<Candidate>([]);
  }

  ngOnInit(): void {
    this.loadCandidates();
  }

  loadCandidates(): void {
    this.isLoading = true;
    this.candidateService.getAllCandidates().subscribe({
      next: (candidates) => {
        this.dataSource.data = candidates;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.isLoading = false;
      },
      error: (error) => {
        this.snackBar.open(
          `Error loading candidates: ${error.message}`,
          'Close',
          {
            duration: 5000,
            panelClass: ['error-snackbar']
          }
        );
        this.isLoading = false;
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getSeniorityClass(seniority: string): string {
    return seniority === 'senior' ? 'senior-badge' : 'junior-badge';
  }

  getAvailabilityIcon(availability: boolean): string {
    return availability ? 'check_circle' : 'cancel';
  }

  getAvailabilityClass(availability: boolean): string {
    return availability ? 'available' : 'not-available';
  }

  deleteCandidate(candidate: Candidate): void {
    if (confirm(`Are you sure you want to delete ${candidate.name} ${candidate.surname}?`)) {
      this.candidateService.deleteCandidate(candidate._id!).subscribe({
        next: () => {
          this.snackBar.open('Candidate deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadCandidates();
        },
        error: (error) => {
          this.snackBar.open(`Error: ${error.message}`, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }
}
