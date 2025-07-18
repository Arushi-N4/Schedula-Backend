import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1752761283585 implements MigrationInterface {
    name = 'InitSchema1752761283585'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "doctor" ADD "name" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "patient" ADD "name" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user" ADD "name" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "patient" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "doctor" DROP COLUMN "name"`);
    }

}
