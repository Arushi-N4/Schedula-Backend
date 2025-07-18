import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1752821742003 implements MigrationInterface {
    name = 'InitSchema1752821742003'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "doctor" DROP CONSTRAINT "UQ_e0e5232bacc279f155fc62dc3be"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "doctor" ADD CONSTRAINT "UQ_e0e5232bacc279f155fc62dc3be" UNIQUE ("experience")`);
    }

}
