import { JwtModuleOptions } from '@nestjs/jwt';

export default (): JwtModuleOptions => ({
  secret: process.env.JWT_SECRET || 'super-secret-key',
  signOptions: {
    expiresIn: process.env.JWT_EXPIRATION || '15m',
  },
});
