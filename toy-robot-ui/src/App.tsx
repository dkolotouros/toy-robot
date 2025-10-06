import { useState, useEffect } from 'react';
import type { RobotPosition } from './types/robot';
import { RobotGrid } from './components/RobotGrid';
import { Button } from './components/Button';
import { ErrorMessage } from './components/ErrorMessage';
import * as robotApi from './api-calls/robotApi';

function App() {
  const [robotPosition, setRobotPosition] = useState<RobotPosition | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showReport, setShowReport] = useState(false);

  const clearError = () => setError(null);

  useEffect(() => {
    const loadRobotPosition = async () => {
        const position = await robotApi.getReport();
        if(position) setRobotPosition(position);
    }
    loadRobotPosition();
    }, []);

  const handleCellClick = async (x: number, y: number) => {
    try {
      clearError();
      setShowReport(false);
      const position = await robotApi.placeRobot(x, y);
      setRobotPosition(position);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place robot');
    }
  };

  const handleMove = async () => {
    try {
      clearError();
      setShowReport(false);
      const position = await robotApi.moveRobot();
      setRobotPosition(position);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to move robot');
    }
  };

  const handleLeft = async () => {
    try {
      clearError();
      setShowReport(false);
      const position = await robotApi.rotateLeft();
      setRobotPosition(position);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to rotate left');
    }
  };

  const handleRight = async () => {
    try {
      clearError();
      setShowReport(false);
      const position = await robotApi.rotateRight();
      setRobotPosition(position);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to rotate right');
    }
  };

  const handleReport = async () => {
    try {
      clearError();
      const position = await robotApi.getReport();
      setRobotPosition(position);
      setShowReport(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get report');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold text-white mb-2">Toy Robot Simulator</h1>
      <p className="text-gray-400 mb-8">Click on a cell to place robot. Use the buttons to move</p>

      <div className="mb-6">
        <RobotGrid robotPosition={robotPosition} onCellClick={handleCellClick} />
      </div>

      <div className="flex gap-4 justify-center mb-4">
        <Button onClick={handleMove} label="Move" />
        <Button onClick={handleLeft} label="Left" />
        <Button onClick={handleRight} label="Right" />
      </div>

      <div className="flex justify-center">
        <Button onClick={handleReport} label="Report" />
      </div>

      <ErrorMessage message={error} />

      {showReport && robotPosition && !error && (
        <p className="text-white mt-4">
          Position: ({robotPosition.x}, {robotPosition.y}) facing {robotPosition.direction}
        </p>
      )}
    </div>
  );
}

export default App;
