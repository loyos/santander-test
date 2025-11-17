import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ReactiveFormsModule } from "@angular/forms";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HttpClientTestingModule } from "@angular/common/http/testing";

import { CandidateFormComponent } from "./candidate-form.component";
import { CandidateService } from "../../services/candidate.service";

describe("CandidateFormComponent", () => {
  let component: CandidateFormComponent;
  let fixture: ComponentFixture<CandidateFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CandidateFormComponent],
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        BrowserAnimationsModule,
        MatSnackBarModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
      ],
      providers: [CandidateService],
    }).compileComponents();

    fixture = TestBed.createComponent(CandidateFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should have an invalid form when empty", () => {
    expect(component.candidateForm.valid).toBeFalsy();
  });

  it("should validate name field as required", () => {
    const nameControl = component.candidateForm.get("name");
    expect(nameControl?.valid).toBeFalsy();
    expect(nameControl?.hasError("required")).toBeTruthy();

    nameControl?.setValue("Loy");
    expect(nameControl?.valid).toBeTruthy();
  });

  it("should validate surname field as required", () => {
    const surnameControl = component.candidateForm.get("surname");
    expect(surnameControl?.valid).toBeFalsy();
    expect(surnameControl?.hasError("required")).toBeTruthy();

    surnameControl?.setValue("Ramirez");
    expect(surnameControl?.valid).toBeTruthy();
  });

  it("should reset form", () => {
    component.candidateForm.patchValue({
      name: "Loy",
      surname: "Ramirez",
    });
    component.selectedFileName = "test.xlsx";

    component.resetForm();

    expect(component.candidateForm.value.name).toBeNull();
    expect(component.candidateForm.value.surname).toBeNull();
    expect(component.selectedFileName).toBe("");
  });
});
