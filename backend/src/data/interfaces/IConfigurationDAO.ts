export interface Configuration {
  id: number;
  response: string;
  type: string;
}

export interface ConfigurationData {
  configuration: Configuration[];
}

export interface IConfigurationDAO {
  findAll(): Promise<ConfigurationData>;
  findById(id: number): Promise<Configuration | null>;
  findRandom(): Promise<Configuration>;
}

