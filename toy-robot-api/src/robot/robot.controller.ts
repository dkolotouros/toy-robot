import { Controller, Post, Get, Body, HttpCode, BadRequestException, NotFoundException } from '@nestjs/common';
import { RobotService } from './robot.service';
import { PlaceRobotDto } from './dto/place-robot.dto';
import { RobotResponseDto } from './dto/robot-response.dto';

@Controller('robot')
export class RobotController {
    constructor(private readonly robotService: RobotService) {}

    @Post('place')
    @HttpCode(200)
    async placeRobot(@Body() dto: PlaceRobotDto): Promise<RobotResponseDto> {
        try {
            return await this.robotService.placeRobot(dto);
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    @Post('move')
    @HttpCode(200)
    async moveRobot(): Promise<RobotResponseDto> {
        try {
            return await this.robotService.moveRobot();
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    @Post('left')
    @HttpCode(200)
    async rotateLeft(): Promise<RobotResponseDto> {
        try {
            return await this.robotService.rotateLeft();
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    @Post('right')
    @HttpCode(200)
    async rotateRight(): Promise<RobotResponseDto> {
        try {
            return await this.robotService.rotateRight();
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    @Get('report')
    async getReport(): Promise<RobotResponseDto> {
        try {
            return await this.robotService.getReport();
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }
}
