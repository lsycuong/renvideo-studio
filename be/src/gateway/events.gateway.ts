//src/gateway/events.gateway.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class VideoEventsGateway {
  private listeners: Map<string, (data: any) => void> = new Map();

  addListener(taskId: string, callback: (data: any) => void) {
    this.listeners.set(taskId, callback);
  }
  removeListener(taskId: string) {
    this.listeners.delete(taskId);
  }

  emit(taskId: string, data: any) {
    if (this.listeners.has(taskId)) {
      this.listeners.get(taskId)!(data);
    }
  }
}
