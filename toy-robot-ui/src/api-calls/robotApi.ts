import type { Direction, RobotPosition } from '../types/robot';

const API_BASE_URL = 'http://localhost:3000';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
}

export async function placeRobot(
  x: number,
  y: number,
  direction?: Direction
): Promise<RobotPosition> {
  const response = await fetch(`${API_BASE_URL}/robot/place`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ x, y, ...(direction && { direction }) }),
  });
  return handleResponse<RobotPosition>(response);
}

export async function moveRobot(): Promise<RobotPosition> {
  const response = await fetch(`${API_BASE_URL}/robot/move`, {
    method: 'POST',
  });
  return handleResponse<RobotPosition>(response);
}

export async function rotateLeft(): Promise<RobotPosition> {
  const response = await fetch(`${API_BASE_URL}/robot/left`, {
    method: 'POST',
  });
  return handleResponse<RobotPosition>(response);
}

export async function rotateRight(): Promise<RobotPosition> {
  const response = await fetch(`${API_BASE_URL}/robot/right`, {
    method: 'POST',
  });
  return handleResponse<RobotPosition>(response);
}

export async function getReport(): Promise<RobotPosition> {
  const response = await fetch(`${API_BASE_URL}/robot/report`);
  return handleResponse<RobotPosition>(response);
}
