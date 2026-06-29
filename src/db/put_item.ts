import {
  DynamoDBDocumentClient,
  PutCommand,
  PutCommandInput,
} from "@aws-sdk/lib-dynamodb";

export const putItem = async (
  client: DynamoDBDocumentClient,
  item: PutCommandInput,
) => {
  const result = await client.send(new PutCommand(item));
  return result;
};
