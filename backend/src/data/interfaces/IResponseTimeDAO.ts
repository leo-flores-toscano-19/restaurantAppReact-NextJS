export interface ResponseTime {
  id: number;
  issueId: number;
  storeName: string;
  module: string;
  complaint: string;
  initialContactTime: string;
  responseTime: string;
  remediationDetails: string;
  remediationDate: string;
  followupDate: string;
  followupDetails: string;
  status: string;
  assignedTo: string;
  priority: string;
}

export interface ResponseTimesData {
  responses: ResponseTime[];
}

export interface IResponseTimeDAO {
  findAll(): Promise<ResponseTimesData>;
}

