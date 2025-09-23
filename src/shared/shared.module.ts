import { Global, Module } from '@nestjs/common';
import { Upload } from './scalars/upload.scalar';
import { Mixed } from './scalars/mixed.scalar';

@Global()
@Module({
  providers: [Upload, Mixed],
  exports: [Upload, Mixed],
})
export class SharedModule {}
