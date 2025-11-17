import { Test, TestingModule } from "@nestjs/testing";
import { CandidatesController } from "./candidates.controller";
import { CandidatesService } from "./candidates.service";

describe("CandidatesController", () => {
  let controller: CandidatesController;
  let service: CandidatesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CandidatesController],
      providers: [
        {
          provide: CandidatesService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<CandidatesController>(CandidatesController);
    service = module.get<CandidatesService>(CandidatesService);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  describe("create", () => {
    it("should call candidatesService.create with correct parameters", async () => {
      const dto = { name: "Loy", surname: "Ramirez" };
      const file = {} as Express.Multer.File;
      const expectedResult = [
        {
          _id: "1",
          name: "Loy",
          surname: "Ramirez",
          seniority: "junior",
          years: 2,
          availability: true,
        },
      ];

      jest.spyOn(service, "create").mockResolvedValue(expectedResult as any);

      const result = await controller.create(dto, file);

      expect(service.create).toHaveBeenCalledWith(dto, file);
      expect(result).toEqual(expectedResult);
    });
  });

  describe("findAll", () => {
    it("should return an array of candidates", async () => {
      const expectedResult = [
        {
          _id: "1",
          name: "Loy",
          surname: "Ramirez",
          seniority: "junior",
          years: 2,
          availability: true,
        },
      ];

      jest.spyOn(service, "findAll").mockResolvedValue(expectedResult as any);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(expectedResult);
    });
  });
});
