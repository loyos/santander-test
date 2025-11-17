import { Component, EventEmitter, Output, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CandidateService } from '../../services/candidate.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-candidate-form',
  templateUrl: './candidate-form.component.html',
  styleUrls: ['./candidate-form.component.scss']
})
export class CandidateFormComponent {
  @Output() candidatesAdded = new EventEmitter<void>();
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  candidateForm: FormGroup;
  selectedFile: File | null = null;
  selectedFileName = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private candidateService: CandidateService,
    private snackBar: MatSnackBar
  ) {
    this.candidateForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(1)]],
      surname: ['', [Validators.required, Validators.minLength(1)]],
      file: [null, Validators.required]
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      const validTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];

      if (!validTypes.includes(file.type)) {
        this.snackBar.open('Please select a valid Excel file (.xls or .xlsx)', 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.selectedFile = null;
        this.selectedFileName = '';
        this.candidateForm.patchValue({ file: null });
        return;
      }

      this.selectedFile = file;
      this.selectedFileName = file.name;
      this.candidateForm.patchValue({ file: file });
    }
  }

  onSubmit(): void {
    if (this.candidateForm.invalid || !this.selectedFile) {
      this.snackBar.open('Please fill in all required fields and select a file', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isLoading = true;
    const { name, surname } = this.candidateForm.value;

    this.candidateService.createCandidates(name, surname, this.selectedFile).subscribe({
      next: (candidates) => {
        this.snackBar.open(
          'Candidate added successfully!',
          'Close',
          {
            duration: 5000,
            panelClass: ['success-snackbar']
          }
        );
        this.resetForm();
        this.candidatesAdded.emit();
        this.isLoading = false;
      },
      error: (error) => {
        this.snackBar.open(
          `Error: ${error.message}`,
          'Close',
          {
            duration: 7000,
            panelClass: ['error-snackbar']
          }
        );
        this.isLoading = false;
      }
    });
  }

  resetForm(): void {
    this.candidateForm.reset();
    this.selectedFile = null;
    this.selectedFileName = '';
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  get nameControl() {
    return this.candidateForm.get('name');
  }

  get surnameControl() {
    return this.candidateForm.get('surname');
  }

  get fileControl() {
    return this.candidateForm.get('file');
  }
}
