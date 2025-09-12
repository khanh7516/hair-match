import { ConfigService } from "@nestjs/config";

export class ConfigUtils {
  static getRequired(config: ConfigService, key: string): string {
    const value = config.get<string>(key);
    if (!value) {
      throw new Error(`Missing required config key: ${key}`);
    }
    return value;
  }
}