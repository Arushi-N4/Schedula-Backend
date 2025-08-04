import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753621881448 implements MigrationInterface {
    name = 'InitSchema1753621881448'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "appointment" ADD "reportingStartTime" TIME`);
        await queryRunner.query(`ALTER TABLE "appointment" ADD "reportingEndTime" TIME`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "appointment" DROP COLUMN "reportingEndTime"`);
        await queryRunner.query(`ALTER TABLE "appointment" DROP COLUMN "reportingStartTime"`);
    }

}
