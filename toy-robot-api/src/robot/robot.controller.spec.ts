import { Test, TestingModule } from '@nestjs/testing';
import { RobotController } from './robot.controller';
import { RobotService } from './robot.service';

describe('RobotController', () => {
  let controller: RobotController;
  let service: RobotService;

  const mockRobotService = {
    placeRobot: jest.fn(),
    moveRobot: jest.fn(),
    rotateLeft: jest.fn(),
    rotateRight: jest.fn(),
    getReport: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RobotController],
      providers: [
        {
          provide: RobotService,
          useValue: mockRobotService,
        },
      ],
    }).compile();

    controller = module.get<RobotController>(RobotController);
    service = module.get<RobotService>(RobotService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
