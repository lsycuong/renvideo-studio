import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';
import { AIProvider, AITaskResult } from '../ai-provider.interface';

@Injectable()
export class ViduProvider implements AIProvider {
  readonly name = 'vidu';
  private readonly logger = new Logger(ViduProvider.name);

  constructor(private readonly config: ConfigService) {}

  private get API_KEY(): string {
    return 'Token ' + this.config.get<string>('API_KEY_VIDU');
  }

  private get API_URL(): string {
    return this.config.get<string>('API_URL_VIDU') || 'https://api.vidu.com/ent/v2';
  }

  async createTask(endpoint: string, payload: any): Promise<AITaskResult> {
    try {
      const apiResponse = await axios.post(`${this.API_URL}/${endpoint}`, payload, {
        headers: {
          Authorization: this.API_KEY,
          'Content-Type': 'application/json',
        },
      });
      return { response: apiResponse.data };
    } catch (apiError: any) {
      this.logger.error(`Vidu API Error: ${apiError.message}`, apiError.response?.data);
      throw new InternalServerErrorException(
        `Lỗi AI Provider: ${apiError.response?.data?.msg || apiError.message}`,
      );
    }
  }

  async checkStatus(taskId: string): Promise<any> {
    try {
      const url = `${this.API_URL}/tasks/${encodeURIComponent(taskId)}/creations`;
      const response = await axios.get(url, {
        headers: { Authorization: this.API_KEY },
      });
      return response.data;
    } catch (error: any) {
      return { error: true, message: error.message };
    }
  }

  async getVoice(model: string): Promise<any> {
    const targetModel = model === 'vidu' ? 'all' : 'all';
    try {
      const response = await axios.get(`${this.API_URL}/get_voice`, {
        params: { model: targetModel },
        headers: {
          Authorization: this.API_KEY,
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error: any) {
      this.logger.error(
        `[GetVoice Proxy Error]: ${error.response?.data?.msg || error.message}`,
      );
      throw new InternalServerErrorException('Không thể lấy danh sách giọng nói');
    }
  }
}
