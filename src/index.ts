import {
  // CreateTableCommandOutput,
  DynamoDBClient,
  DynamoDBClientConfig,
  paginateScan,
} from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import chalk from "chalk";
import { createTable } from "./db/create_table.js";
import { putItem } from "./db/put_item.js";
import { randomUUID } from "crypto";

const main = async (): Promise<void> => {
  const config: DynamoDBClientConfig = {
    region: process.env.REGION,
    endpoint: process.env.DB_ENDPOINT,
    credentials: {
      accessKeyId: process.env.ACCESS_KEY! || "test",
      secretAccessKey: process.env.SECRET_ACCESS_KEY! || "test",
    },
  };

  const client: DynamoDBClient = new DynamoDBClient(config);
  const dbClient: DynamoDBDocumentClient = DynamoDBDocumentClient.from(client);
  /* 
    const border: string = chalk.green("-".repeat(100));

  console.log(border);
  const result: CreateTableCommandOutput | null = await createTable(dbClient);
  console.log({ result });
  console.log(border); 
  */

  const putCommandInput = {
    TableName: "Users",
    Item: {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
    },
  };
  /* 
  const acknowledgement = await putItem(dbClient, putCommandInput);
  console.log(acknowledgement);
 */
  /*   const allItems = await dbClient.send(new ScanCommand({ TableName: "Users" }));
  console.log(allItems);
 */
  // await mockItems(putCommandInput, dbClient);

  await scrollItems(client);
  dbClient.destroy();
};

main();

const scrollItems = async (client: DynamoDBClient) => {
  const paginator = paginateScan({ client }, { TableName: "Users", Limit: 10 });

  for await (const page of paginator) {
    console.log(page.Items);
    await new Promise((res) => setTimeout(res, 200));
  }
};

interface insert {
  TableName: string;
  Item: {
    id: string;
    name: string;
    email: string;
  };
}

const mockItems = async (
  putCommandInput: insert,
  dbClient: DynamoDBDocumentClient,
) => {
  for (let i = 0; i < 50; i++) {
    const id = randomUUID();
    putCommandInput.Item.id = id;
    const result = await putItem(dbClient, putCommandInput);
    console.log(`id -> ${id}`);
    console.log(`${i}th item inserted-> ${result}`);
  }
};
