export class EnvHelper {
    static getEnvUrl(): string {
        const env = process.env.Env;
        switch (env) {
            case 'QA':
                return process.env.QA_URL || '';
            case 'PROD':
                return process.env.PROD_URL || '';
            default:
                throw new Error(`Unknown environment: ${env}`);
        }
    }
}