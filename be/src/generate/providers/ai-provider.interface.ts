export interface AITaskResult {
  response: any;
}

export interface AIProvider {
  readonly name: string;
  createTask(endpoint: string, payload: any): Promise<AITaskResult>;
  checkStatus(taskId: string): Promise<any>;
  getVoice?(model: string): Promise<any>;
}
