import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753115047125 implements MigrationInterface {
    name = 'InitSchema1753115047125'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" ALTER COLUMN "date" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" ALTER COLUMN "date" SET NOT NULL`);
    }

}
