import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import chalk from "chalk";
import { createTable } from "./db/create_table.js";

const main = async (): Promise<void> => {
  const border = chalk.green("-".repeat(100));

  const client: DynamoDBClient = new DynamoDBClient({
    region: "us-east-1",
    endpoint: "http://localhost:4566", // IMPORTANT: LocalStack endpoint
    credentials: {
      accessKeyId: "test",
      secretAccessKey: "test",
    },
  });

  const dbClient = DynamoDBDocumentClient.from(client);
  console.log(border);
  const result = await createTable(dbClient);
  console.log({ result });
  console.log(border);
  dbClient.destroy();
};

main();
