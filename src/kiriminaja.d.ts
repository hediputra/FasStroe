declare module "kiriminaja" {
  export enum KAEnv {
    SANDBOX = "sandbox",
    PRODUCTION = "production"
  }
  
  interface KiriminAjaInitConfig {
    env: KAEnv;
    apiKey: string;
  }

  interface KiriminAjaStatic {
    init(config: KiriminAjaInitConfig): void;
    coverageArea: {
      districtsByName(query: string): Promise<any>;
      pricingExpress(payload: any): Promise<any>;
    };
  }

  const KiriminAja: KiriminAjaStatic;
  export default KiriminAja;
}
