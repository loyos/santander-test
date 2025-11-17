import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { CandidateTableComponent } from './candidate-table.component';
import { CandidateService } from '../../services/candidate.service';

describe('CandidateTableComponent', () => {
  let component: CandidateTableComponent;
  let fixture: ComponentFixture<CandidateTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CandidateTableComponent ],
      imports: [
        HttpClientTestingModule,
        BrowserAnimationsModule,
        MatTableModule,
        MatPaginatorModule,
        MatSortModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule
      ],
      providers: [CandidateService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CandidateTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct displayed columns', () => {
    expect(component.displayedColumns).toEqual(['name', 'surname', 'seniority', 'years', 'availability', 'actions']);
  });

  it('should return correct seniority class', () => {
    expect(component.getSeniorityClass('senior')).toBe('senior-badge');
    expect(component.getSeniorityClass('junior')).toBe('junior-badge');
  });

  it('should return correct availability icon', () => {
    expect(component.getAvailabilityIcon(true)).toBe('check_circle');
    expect(component.getAvailabilityIcon(false)).toBe('cancel');
  });

  it('should return correct availability class', () => {
    expect(component.getAvailabilityClass(true)).toBe('available');
    expect(component.getAvailabilityClass(false)).toBe('not-available');
  });
});
