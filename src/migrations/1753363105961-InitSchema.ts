import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753363105961 implements MigrationInterface {
    name = 'InitSchema1753363105961'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP COLUMN "mode"`);
        await queryRunner.query(`ALTER TABLE "slot" DROP COLUMN "date"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" ADD "date" date`);
        await queryRunner.query(`ALTER TABLE "slot" ADD "mode" character varying NOT NULL`);
    }

}
