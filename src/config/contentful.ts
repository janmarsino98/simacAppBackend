import { createClient } from 'contentful-management';

// Initialize the client with the management token
// Using lazy initialization for space and environment to avoid connecting immediately on import
const client = createClient({
  accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN!,
});

let space: any = null;
let environment: any = null;

export async function getEnvironment() {
  if (!environment) {
    // If we haven't fetched the environment yet, do it now
    if (!space) {
        space = await client.getSpace(process.env.CONTENTFUL_SPACE_ID!);
    }
    environment = await space.getEnvironment(process.env.CONTENTFUL_ENVIRONMENT || 'master');
  }
  return environment;
}

export { client };
