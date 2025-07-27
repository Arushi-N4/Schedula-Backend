import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753182903681 implements MigrationInterface {
    name = 'InitSchema1753182903681'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP CONSTRAINT "FK_4ac60993a9a2b015da6393c0627"`);
        await queryRunner.query(`ALTER TABLE "slot" ADD CONSTRAINT "FK_4ac60993a9a2b015da6393c0627" FOREIGN KEY ("availabilityId") REFERENCES "availability"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP CONSTRAINT "FK_4ac60993a9a2b015da6393c0627"`);
        await queryRunner.query(`ALTER TABLE "slot" ADD CONSTRAINT "FK_4ac60993a9a2b015da6393c0627" FOREIGN KEY ("availabilityId") REFERENCES "availability"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
