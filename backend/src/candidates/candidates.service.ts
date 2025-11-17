import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as XLSX from "xlsx";
import { Candidate, CandidateDocument } from "./schemas/candidate.schema";
import { CreateCandidateDto } from "./dto/create-candidate.dto";
import { CandidateResponseDto } from "./dto/candidate-response.dto";

@Injectable()
export class CandidatesService {
  constructor(
    @InjectModel(Candidate.name)
    private candidateModel: Model<CandidateDocument>
  ) {}

  async create(
    createCandidateDto: CreateCandidateDto,
    file: Express.Multer.File
  ): Promise<CandidateResponseDto[]> {
    if (!file) {
      throw new BadRequestException("Excel file is required");
    }

    const validMimeTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    if (!validMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        "Invalid file type. Please upload an Excel file (.xls or .xlsx)"
      );
    }

    const candidates = this.parseExcelFile(file.buffer, createCandidateDto);

    if (candidates.length === 0) {
      throw new BadRequestException(
        "No valid candidate data found in Excel file"
      );
    }

    const candidate = candidates[0];
    const savedCandidate = await this.candidateModel.create(candidate);

    return [this.toResponseDto(savedCandidate)];
  }

  async findAll(): Promise<CandidateResponseDto[]> {
    const candidates = await this.candidateModel
      .find()
      .sort({ createdAt: -1 })
      .exec();
    return candidates.map((candidate) => this.toResponseDto(candidate));
  }

  async remove(id: string): Promise<void> {
    const result = await this.candidateModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Candidate with ID ${id} not found`);
    }
  }

  private parseExcelFile(
    buffer: Buffer,
    baseInfo: CreateCandidateDto
  ): Partial<Candidate>[] {
    try {
      const workbook = XLSX.read(buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const rawData: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      const dataRows = rawData.filter(
        (row) => row && row.length >= 3 && row[0] !== "Seniority"
      );

      if (dataRows.length === 0) {
        throw new BadRequestException(
          "Excel file is empty or has invalid format"
        );
      }

      if (dataRows.length > 1) {
        throw new BadRequestException(
          `Excel file contains ${dataRows.length} rows of data. Please upload a file with exactly one row.`
        );
      }

      const row = dataRows[0];

      if (!row || row.length < 3) {
        throw new BadRequestException(
          `Invalid data format. Expected 3 columns.`
        );
      }

      const [seniorityRaw, yearsRaw, availabilityRaw] = row;

      const seniority = String(seniorityRaw).toLowerCase().trim();
      if (seniority !== "junior" && seniority !== "senior") {
        throw new BadRequestException(
          ` Invalid seniority value "${seniorityRaw}". Must be "junior" or "senior".`
        );
      }

      const years = Number(yearsRaw);
      if (isNaN(years) || years < 0) {
        throw new BadRequestException(
          `Invalid years of experience "${yearsRaw}". Must be a positive number.`
        );
      }

      let availability: boolean;
      const availabilityStr = String(availabilityRaw).toLowerCase().trim();

      if (
        availabilityStr === "true" ||
        availabilityStr === "1" ||
        availabilityStr === "yes"
      ) {
        availability = true;
      } else if (
        availabilityStr === "false" ||
        availabilityStr === "0" ||
        availabilityStr === "no"
      ) {
        availability = false;
      } else if (typeof availabilityRaw === "boolean") {
        availability = availabilityRaw;
      } else {
        throw new BadRequestException(
          `Invalid availability value "${availabilityRaw}". Must be true/false, yes/no, or 1/0.`
        );
      }

      return [
        {
          name: baseInfo.name,
          surname: baseInfo.surname,
          seniority,
          years: Math.floor(years),
          availability,
        },
      ];
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to parse Excel file: ${error.message}`
      );
    }
  }

  private toResponseDto(candidate: any): CandidateResponseDto {
    return {
      _id: candidate._id?.toString(),
      name: candidate.name,
      surname: candidate.surname,
      seniority: candidate.seniority,
      years: candidate.years,
      availability: candidate.availability,
      createdAt: candidate.createdAt,
      updatedAt: candidate.updatedAt,
    };
  }
}
