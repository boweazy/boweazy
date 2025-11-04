import { Request, Response } from 'express';
import { getHealth, getReadiness } from './healthController';

describe('Health Controller', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    mockRequest = {};
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    mockResponse = {
      status: statusMock,
    };
  });

  describe('getHealth', () => {
    it('should return 200 with health status', () => {
      getHealth(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'ok',
          service: 'smartflowsystems-backend',
          timestamp: expect.any(String) as string,
        })
      );
    });
  });

  describe('getReadiness', () => {
    it('should return 200 when service is ready', () => {
      getReadiness(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'ready',
          timestamp: expect.any(String) as string,
          checks: expect.any(Object) as object,
        })
      );
    });
  });
});
