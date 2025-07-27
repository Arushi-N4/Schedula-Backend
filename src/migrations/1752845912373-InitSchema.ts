import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1752845912373 implements MigrationInterface {
    name = 'InitSchema1752845912373'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" ADD CONSTRAINT "UQ_57b225155c087447a4610566daf" UNIQUE ("doctorId", "date", "startTime", "endTime", "mode")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP CONSTRAINT "UQ_57b225155c087447a4610566daf"`);
    }

}
