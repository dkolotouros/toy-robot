import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RobotService } from './robot.service';
import { Robot } from './entities/robot.entity';
import { PositionHistory } from './entities/position-history.entity';
import { Direction } from './enums/direction.enum';

describe('RobotService', () => {
  let service: RobotService;
  let robotRepository: Repository<Robot>;
  let historyRepository: Repository<PositionHistory>;

  const mockRobotRepository = {
    findOne: jest.fn(),
    save: jest.fn(),
  };

  const mockHistoryRepository = {
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RobotService,
        {
          provide: getRepositoryToken(Robot),
          useValue: mockRobotRepository,
        },
        {
          provide: getRepositoryToken(PositionHistory),
          useValue: mockHistoryRepository,
        },
      ],
    }).compile();

    service = module.get<RobotService>(RobotService);
    robotRepository = module.get<Repository<Robot>>(getRepositoryToken(Robot));
    historyRepository = module.get<Repository<PositionHistory>>(
      getRepositoryToken(PositionHistory),
    );

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('placeRobot', () => {
    it('should place a new robot at valid position', async () => {
      mockRobotRepository.findOne.mockResolvedValue(null);
      mockRobotRepository.save.mockResolvedValue({
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.NORTH,
        isActive: true,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.placeRobot({
        x: 0,
        y: 0,
        direction: Direction.NORTH,
      });

      expect(result).toEqual({ x: 0, y: 0, direction: Direction.NORTH });
      expect(mockRobotRepository.save).toHaveBeenCalledWith({
        x: 0,
        y: 0,
        direction: Direction.NORTH,
        isActive: true,
      });
    });

    it('should update existing robot position', async () => {
      const existingRobot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.NORTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(existingRobot);
      mockRobotRepository.save.mockResolvedValue({
        ...existingRobot,
        x: 2,
        y: 3,
        direction: Direction.EAST,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.placeRobot({
        x: 2,
        y: 3,
        direction: Direction.EAST,
      });

      expect(result).toEqual({ x: 2, y: 3, direction: Direction.EAST });
    });

    it('should throw error for invalid position (x < 0)', async () => {
      await expect(
        service.placeRobot({ x: -1, y: 0, direction: Direction.NORTH }),
      ).rejects.toThrow('Invalid position: (-1, 0)');
    });

    it('should throw error for invalid position (x > 4)', async () => {
      await expect(
        service.placeRobot({ x: 5, y: 0, direction: Direction.NORTH }),
      ).rejects.toThrow('Invalid position: (5, 0)');
    });

    it('should throw error for invalid position (y < 0)', async () => {
      await expect(
        service.placeRobot({ x: 0, y: -1, direction: Direction.NORTH }),
      ).rejects.toThrow('Invalid position: (0, -1)');
    });

    it('should throw error for invalid position (y > 4)', async () => {
      await expect(
        service.placeRobot({ x: 0, y: 5, direction: Direction.NORTH }),
      ).rejects.toThrow('Invalid position: (0, 5)');
    });
  });

  describe('moveRobot', () => {
    it('should throw error when robot not placed', async () => {
      mockRobotRepository.findOne.mockResolvedValue(null);

      await expect(service.moveRobot()).rejects.toThrow(
        'Robot not placed on the table',
      );
    });

    it('should move robot north successfully', async () => {
      const robot = {
        id: 1,
        x: 2,
        y: 2,
        direction: Direction.NORTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        y: 3,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.moveRobot();

      expect(result).toEqual({ x: 2, y: 3, direction: Direction.NORTH });
    });

    it('should move robot east successfully', async () => {
      const robot = {
        id: 1,
        x: 2,
        y: 2,
        direction: Direction.EAST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        x: 3,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.moveRobot();

      expect(result).toEqual({ x: 3, y: 2, direction: Direction.EAST });
    });

    it('should not move robot beyond north boundary', async () => {
      const robot = {
        id: 1,
        x: 2,
        y: 4,
        direction: Direction.NORTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);

      await expect(service.moveRobot()).rejects.toThrow('Cannot move: robot would fall off the table');
      expect(mockRobotRepository.save).not.toHaveBeenCalled();
    });

    it('should not move robot beyond south boundary', async () => {
      const robot = {
        id: 1,
        x: 2,
        y: 0,
        direction: Direction.SOUTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);

      await expect(service.moveRobot()).rejects.toThrow('Cannot move: robot would fall off the table');
      expect(mockRobotRepository.save).not.toHaveBeenCalled();
    });

    it('should not move robot beyond east boundary', async () => {
      const robot = {
        id: 1,
        x: 4,
        y: 2,
        direction: Direction.EAST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);

      await expect(service.moveRobot()).rejects.toThrow('Cannot move: robot would fall off the table');
      expect(mockRobotRepository.save).not.toHaveBeenCalled();
    });

    it('should not move robot beyond west boundary', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 2,
        direction: Direction.WEST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);

      await expect(service.moveRobot()).rejects.toThrow('Cannot move: robot would fall off the table');
      expect(mockRobotRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('rotateLeft', () => {
    it('should throw error when robot not placed', async () => {
      mockRobotRepository.findOne.mockResolvedValue(null);

      await expect(service.rotateLeft()).rejects.toThrow(
        'Robot not placed on the table',
      );
    });

    it('should rotate from NORTH to WEST', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.NORTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.WEST,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateLeft();

      expect(result.direction).toBe(Direction.WEST);
    });

    it('should rotate from WEST to SOUTH', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.WEST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.SOUTH,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateLeft();

      expect(result.direction).toBe(Direction.SOUTH);
    });

    it('should rotate from SOUTH to EAST', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.SOUTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.EAST,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateLeft();

      expect(result.direction).toBe(Direction.EAST);
    });

    it('should rotate from EAST to NORTH', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.EAST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.NORTH,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateLeft();

      expect(result.direction).toBe(Direction.NORTH);
    });
  });

  describe('rotateRight', () => {
    it('should throw error when robot not placed', async () => {
      mockRobotRepository.findOne.mockResolvedValue(null);

      await expect(service.rotateRight()).rejects.toThrow(
        'Robot not placed on the table',
      );
    });

    it('should rotate from NORTH to EAST', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.NORTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.EAST,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateRight();

      expect(result.direction).toBe(Direction.EAST);
    });

    it('should rotate from EAST to SOUTH', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.EAST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.SOUTH,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateRight();

      expect(result.direction).toBe(Direction.SOUTH);
    });

    it('should rotate from SOUTH to WEST', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.SOUTH,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.WEST,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateRight();

      expect(result.direction).toBe(Direction.WEST);
    });

    it('should rotate from WEST to NORTH', async () => {
      const robot = {
        id: 1,
        x: 0,
        y: 0,
        direction: Direction.WEST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);
      mockRobotRepository.save.mockResolvedValue({
        ...robot,
        direction: Direction.NORTH,
      });
      mockHistoryRepository.save.mockResolvedValue({});

      const result = await service.rotateRight();

      expect(result.direction).toBe(Direction.NORTH);
    });
  });

  describe('getReport', () => {
    it('should throw error when robot not placed', async () => {
      mockRobotRepository.findOne.mockResolvedValue(null);

      await expect(service.getReport()).rejects.toThrow(
        'Robot not placed on the table',
      );
    });

    it('should return current robot position', async () => {
      const robot = {
        id: 1,
        x: 3,
        y: 2,
        direction: Direction.EAST,
        isActive: true,
      };
      mockRobotRepository.findOne.mockResolvedValue(robot);

      const result = await service.getReport();

      expect(result).toEqual({ x: 3, y: 2, direction: Direction.EAST });
    });
  });
});
