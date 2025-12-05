/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 * @typedef {import('typeorm').QueryRunner} QueryRunner
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
module.exports = class CreateBudget1764905485629 {

    /**
     * @param {QueryRunner} queryRunner
     */
    async up(queryRunner) {
        await queryRunner.query(`
            CREATE TABLE \`budgets\` (
                \`id\` CHAR(36) NOT NULL DEFAULT (UUID()),
                \`amount\` INT NOT NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE=InnoDB
        `)
    }

    /**
     * @param {QueryRunner} queryRunner
     */
    async down(queryRunner) {
        await queryRunner.query(`
            DROP TABLE "budgets"
        `)
    }

}
