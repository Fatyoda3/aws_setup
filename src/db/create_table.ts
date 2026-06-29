import { CreateTableCommand, DynamoDBClient } from "@aws-sdk/client-dynamodb";

export const createTable = async (client: DynamoDBClient) => {
  const command = new CreateTableCommand({
    TableName: "Users",
    AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
    KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
    BillingMode: "PAY_PER_REQUEST",
  });

  try {
    const result = await client.send(command);
    return result;
  } catch (err: any) {
    console.error("Error:", err.message);
    return null;
  }
};
