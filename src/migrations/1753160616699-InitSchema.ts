import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753160616699 implements MigrationInterface {
    name = 'InitSchema1753160616699'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP COLUMN "date"`);
        await queryRunner.query(`ALTER TABLE "slot" ADD "date" date`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP COLUMN "date"`);
        await queryRunner.query(`ALTER TABLE "slot" ADD "date" character varying`);
    }

}
