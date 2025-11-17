import { Test, TestingModule } from "@nestjs/testing";
import { getModelToken } from "@nestjs/mongoose";
import { BadRequestException } from "@nestjs/common";
import { CandidatesService } from "./candidates.service";
import { Candidate } from "./schemas/candidate.schema";
import * as XLSX from "xlsx";

describe("CandidatesService", () => {
  let service: CandidatesService;
  let mockModel: any;

  beforeEach(async () => {
    mockModel = {
      create: jest.fn(),
      find: jest.fn().mockReturnThis(),
      sort: jest.fn().mockReturnThis(),
      exec: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CandidatesService,
        {
          provide: getModelToken(Candidate.name),
          useValue: mockModel,
        },
      ],
    }).compile();

    service = module.get<CandidatesService>(CandidatesService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("create", () => {
    it("should throw BadRequestException if no file is provided", async () => {
      const dto = { name: "Loy", surname: "Ramirez" };

      await expect(service.create(dto, null)).rejects.toThrow(
        BadRequestException
      );
      await expect(service.create(dto, null)).rejects.toThrow(
        "Excel file is required"
      );
    });

    it("should throw BadRequestException for invalid file type", async () => {
      const dto = { name: "Loy", surname: "Ramirez" };
      const file = {
        mimetype: "text/plain",
        buffer: Buffer.from("test"),
      } as Express.Multer.File;

      await expect(service.create(dto, file)).rejects.toThrow(
        BadRequestException
      );
      await expect(service.create(dto, file)).rejects.toThrow(
        "Invalid file type"
      );
    });

    it("should successfully parse Excel file and create candidate", async () => {
      const dto = { name: "Loy", surname: "Ramirez" };

      const ws = XLSX.utils.aoa_to_sheet([
        ["Seniority", "Years", "Availability"],
        ["junior", 2, true],
      ]);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
      const buffer = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

      const file = {
        mimetype:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        buffer: buffer,
      } as Express.Multer.File;

      const mockCandidate = {
        _id: "1",
        name: "Loy",
        surname: "Ramirez",
        seniority: "junior",
        years: 2,
        availability: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockModel.create.mockResolvedValue(mockCandidate);

      const result = await service.create(dto, file);

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe("Loy");
      expect(result[0].surname).toBe("Ramirez");
      expect(result[0].seniority).toBe("junior");
      expect(mockModel.create).toHaveBeenCalled();
    });
  });

  describe("findAll", () => {
    it("should return all candidates", async () => {
      const mockCandidate = {
        _id: "1",
        name: "Loy",
        surname: "Ramirez",
        seniority: "junior",
        years: 2,
        availability: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockModel.exec.mockResolvedValue([mockCandidate]);

      const result = await service.findAll();

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe("Loy");
      expect(mockModel.find).toHaveBeenCalled();
      expect(mockModel.sort).toHaveBeenCalledWith({ createdAt: -1 });
    });
  });
});
