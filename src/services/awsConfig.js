/**
 * AWS Cloud Architecture Configuration (Placeholder for Future Integration)
 *
 * AspirantsCafe is architected to transition cleanly from localStorage mock services
 * to a serverless AWS backend:
 * - AWS Amplify: Frontend CI/CD hosting and branch previews
 * - Amazon Cognito: User pools, JWT authentication, and password recovery
 * - Amazon S3: Pre-signed URL uploads and CloudFront-backed document downloads
 * - Amazon API Gateway + AWS Lambda: RESTful endpoints for resource CRUD and search
 * - Amazon DynamoDB: Single-table or indexed metadata store for resources and user activity
 * - Amazon CloudWatch: Structured logging, latency alarms, and upload metrics
 *
 * NOTE: No real AWS credentials or secrets are stored in the frontend.
 */

export const AWS_CONFIG = {
  mode: 'MOCK_LOCAL', // Switch to 'AWS_PRODUCTION' when backend is provisioned
  region: 'ap-south-1',
  cognito: {
    userPoolId: 'ap-south-1_XXXXXXXXX',
    userPoolWebClientId: 'XXXXXXXXXXXXXXXXXXXXXXXXXX',
  },
  apiGateway: {
    baseUrl: 'https://api.aspirantscafe.example.com/v1',
  },
  s3: {
    bucketName: 'aspirantscafe-academic-resources-prod',
  },
};
