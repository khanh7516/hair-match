import { ConfigService } from "@nestjs/config";
import { ConfigUtils } from "src/common/utils/config.utils";

export abstract class AiProvider {
  protected readonly endpoint: string;

  constructor(protected readonly config: ConfigService, endpointKey: string) {
    this.endpoint = ConfigUtils.getRequired(config, endpointKey);
  }

  abstract generateImage(prompt: string, file: Express.Multer.File): Promise<any>;
}
