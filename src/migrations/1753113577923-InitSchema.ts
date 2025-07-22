import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753113577923 implements MigrationInterface {
    name = 'InitSchema1753113577923'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP CONSTRAINT "UQ_57b225155c087447a4610566daf"`);
        await queryRunner.query(`CREATE TABLE "availability" ("id" SERIAL NOT NULL, "date" character varying, "weekday" character varying, "session" character varying NOT NULL, "consultingStartTime" character varying NOT NULL, "consultingEndTime" character varying NOT NULL, "mode" character varying NOT NULL, "doctorId" integer, CONSTRAINT "PK_05a8158cf1112294b1c86e7f1d3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "slot" ADD "availabilityId" integer`);
        await queryRunner.query(`ALTER TABLE "availability" ADD CONSTRAINT "FK_05b50765bd00c64bfe8052d2b6e" FOREIGN KEY ("doctorId") REFERENCES "doctor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "slot" ADD CONSTRAINT "FK_4ac60993a9a2b015da6393c0627" FOREIGN KEY ("availabilityId") REFERENCES "availability"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "slot" DROP CONSTRAINT "FK_4ac60993a9a2b015da6393c0627"`);
        await queryRunner.query(`ALTER TABLE "availability" DROP CONSTRAINT "FK_05b50765bd00c64bfe8052d2b6e"`);
        await queryRunner.query(`ALTER TABLE "slot" DROP COLUMN "availabilityId"`);
        await queryRunner.query(`DROP TABLE "availability"`);
        await queryRunner.query(`ALTER TABLE "slot" ADD CONSTRAINT "UQ_57b225155c087447a4610566daf" UNIQUE ("date", "startTime", "endTime", "mode", "doctorId")`);
    }

}
