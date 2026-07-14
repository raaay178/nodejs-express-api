import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1783936646998 implements MigrationInterface {
    name = 'migration1783936646998'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`example\`.\`orders\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'PK,AutoIncrement', \`creator\` varchar(100) NOT NULL COMMENT '建立者', \`price\` decimal(10,2) NOT NULL COMMENT '價格', \`product\` varchar(255) NOT NULL COMMENT '商品', \`total\` decimal(10,2) NOT NULL COMMENT '總計', \`create_time\` timestamp(6) NOT NULL COMMENT '建立時間' DEFAULT CURRENT_TIMESTAMP(6), \`update_time\` timestamp(6) NOT NULL COMMENT '更新時間' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`example\`.\`organization\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'PK,AutoIncrement', \`name\` varchar(255) NULL COMMENT '組織名稱', \`enable\` tinyint NOT NULL COMMENT '是否啟用(0:不啟用,1:啟用)' DEFAULT '1', \`create_time\` timestamp(6) NOT NULL COMMENT '建立時間' DEFAULT CURRENT_TIMESTAMP(6), \`update_time\` timestamp(6) NOT NULL COMMENT '更新時間' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`example\`.\`user\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'PK,AutoIncrement', \`name\` varchar(30) NOT NULL COMMENT '登入帳號,用戶名稱[a-zA-Z0-9]', \`password\` varchar(255) NULL COMMENT '登入密碼', \`email\` varchar(60) NOT NULL COMMENT '用戶信箱', \`org_id\` int NOT NULL COMMENT '組織編號 FK oranization.id', \`enable\` tinyint NOT NULL COMMENT '是否啟用(0:不啟用,1:啟用)' DEFAULT '1', \`create_time\` timestamp(6) NOT NULL COMMENT '建立時間' DEFAULT CURRENT_TIMESTAMP(6), \`update_time\` timestamp(6) NOT NULL COMMENT '更新時間' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`example\`.\`user\` ADD CONSTRAINT \`user_org_id\` FOREIGN KEY (\`org_id\`) REFERENCES \`example\`.\`organization\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`example\`.\`user\` DROP FOREIGN KEY \`user_org_id\``);
        await queryRunner.query(`DROP TABLE \`example\`.\`user\``);
        await queryRunner.query(`DROP TABLE \`example\`.\`organization\``);
        await queryRunner.query(`DROP TABLE \`example\`.\`orders\``);
    }

}
