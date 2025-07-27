import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1752840029008 implements MigrationInterface {
    name = 'InitSchema1752840029008'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "slot" ("id" SERIAL NOT NULL, "date" character varying NOT NULL, "startTime" character varying NOT NULL, "endTime" character varying NOT NULL, "mode" character varying NOT NULL, "maxBookings" integer, "doctorId" integer, CONSTRAINT "PK_5b1f733c4ba831a51f3c114607b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "slot" ADD CONSTRAINT "FK_bdc4360dc3145401d1de2bf8d01" FOREIGN KEY ("doctorId") REFERENCES "doctor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP CONSTRAINT "FK_bdc4360dc3145401d1de2bf8d01"`);
        await queryRunner.query(`DROP TABLE "slot"`);
    }

}
