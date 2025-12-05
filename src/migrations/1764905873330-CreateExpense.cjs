/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 * @typedef {import('typeorm').QueryRunner} QueryRunner
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
module.exports = class CreateExpense1764905873330 {

    /**
     * @param {QueryRunner} queryRunner
     */
    async up(queryRunner) {
         await queryRunner.query(`
            CREATE TABLE \`expenses\` (
                \`id\` VARCHAR(36) NOT NULL DEFAULT (UUID()),
                \`description\` TINYTEXT NOT NULL,
                \`amount\` INTEGER NOT NULL,
                CONSTRAINT \`primary_key_id_expenses_table\` PRIMARY KEY (\`id\`)
            ) ENGINE=InnoDB
        `)
    }

    /**
     * @param {QueryRunner} queryRunner
     */
    async down(queryRunner) {
    }

}
