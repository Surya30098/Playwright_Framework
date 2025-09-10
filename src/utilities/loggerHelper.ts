import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    })
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'test-results/test.log' })
  ]
});

export class LoggerHelper {
  static info(message: string) {
    logger.info(message);
  }
  static error(message: string) {
    logger.error(message);
  }
  static warn(message: string) {
    logger.warn(message);
  }
  static debug(message: string) {
    logger.debug(message);
  }
}
