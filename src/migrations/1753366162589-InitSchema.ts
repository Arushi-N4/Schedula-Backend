import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753366162589 implements MigrationInterface {
    name = 'InitSchema1753366162589'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "availability" ADD "isActive" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "slot" ADD "isActive" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP COLUMN "isActive"`);
        await queryRunner.query(`ALTER TABLE "availability" DROP COLUMN "isActive"`);
    }

}
