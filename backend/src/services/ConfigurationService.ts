import type { IConfigurationDAO, Configuration, ConfigurationData } from '../data/interfaces/IConfigurationDAO';

export class ConfigurationService {
  constructor(private configurationDAO: IConfigurationDAO) {}

  async getAllConfiguration(): Promise<ConfigurationData> {
    return await this.configurationDAO.findAll();
  }

  async getRandomConfiguration(): Promise<Configuration> {
    return await this.configurationDAO.findRandom();
  }

  async getConfigurationById(id: number): Promise<Configuration | null> {
    return await this.configurationDAO.findById(id);
  }
}

