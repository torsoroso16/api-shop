import { Module } from '@nestjs/common';
import { AttributesService } from './services/attributes.service';
import { AttributesResolver } from './controllers/attributes.resolver';
import { AttributeRepository } from './repositories/attribute.repository';

@Module({
  providers: [
    AttributesResolver,
    AttributesService,
    {
      provide: 'IAttributeRepository',
      useClass: AttributeRepository,
    },
  ],
})
export class AttributesModule {}
