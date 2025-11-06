import fs from 'fs/promises';
import path from 'path';
import type { IConfigurationDAO, ConfigurationData, Configuration } from '../../interfaces/IConfigurationDAO';

export class ConfigurationDAOJSON implements IConfigurationDAO {
  private dataPath = path.join(__dirname, '../../data/configuration.json');

  async findAll(): Promise<ConfigurationData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read configuration data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findById(id: number): Promise<Configuration | null> {
    const data = await this.findAll();
    return data.configuration.find(config => config.id === id) || null;
  }

  async findRandom(): Promise<Configuration> {
    const data = await this.findAll();
    const randomIndex = Math.floor(Math.random() * data.configuration.length);
    return data.configuration[randomIndex];
  }
}

