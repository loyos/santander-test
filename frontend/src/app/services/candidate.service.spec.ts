import { TestBed } from "@angular/core/testing";
import {
  HttpClientTestingModule,
  HttpTestingController,
} from "@angular/common/http/testing";
import { CandidateService } from "./candidate.service";
import { Candidate } from "../models/candidate.model";

describe("CandidateService", () => {
  let service: CandidateService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CandidateService],
    });
    service = TestBed.inject(CandidateService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should create candidates", () => {
    const mockCandidates: Candidate[] = [
      {
        _id: "1",
        name: "Loy",
        surname: "Ramirez",
        seniority: "junior",
        years: 2,
        availability: true,
      },
    ];

    const file = new File([""], "test.xlsx");

    service.createCandidates("Loy", "Ramirez", file).subscribe((candidates) => {
      expect(candidates).toEqual(mockCandidates);
      expect(candidates.length).toBe(1);
    });

    const req = httpMock.expectOne("http://localhost:3000/api/candidates");
    expect(req.request.method).toBe("POST");
    req.flush(mockCandidates);
  });

  it("should get all candidates", () => {
    const mockCandidates: Candidate[] = [
      {
        _id: "1",
        name: "Loy",
        surname: "Ramirez",
        seniority: "junior",
        years: 2,
        availability: true,
      },
      {
        _id: "2",
        name: "Jane",
        surname: "Smith",
        seniority: "senior",
        years: 5,
        availability: false,
      },
    ];

    service.getAllCandidates().subscribe((candidates) => {
      expect(candidates).toEqual(mockCandidates);
      expect(candidates.length).toBe(2);
    });

    const req = httpMock.expectOne("http://localhost:3000/api/candidates");
    expect(req.request.method).toBe("GET");
    req.flush(mockCandidates);
  });
});
