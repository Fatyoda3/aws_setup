import { CreateTableCommand, DynamoDBClient } from "@aws-sdk/client-dynamodb";

export const createTable = async (client: DynamoDBClient) => {
  const command = new CreateTableCommand({
    TableName: "Users",
    AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
    KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
    BillingMode: "PAY_PER_REQUEST",
  });

  try {
    return await client.send(command);
  } catch (err: any) {
    console.error("Error:", err.message);
    return null;
  }
};
