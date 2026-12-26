# EpicReads: Serverless Website on AWS

A landing page where visitors request a free ebook. The visitor enters
their name and email under "Get Your Free Ebook" and clicks "Download ebook".

## How it works
1. The website (hosted on S3) sends the form to API Gateway.
2. API Gateway triggers a Lambda function.
3. Lambda saves the request in DynamoDB.
4. Lambda uses SES to email the site owner from my own domain.
5. The owner replies to that email with the ebook attached, and the reply
   goes to the visitor.

## Architecture
![Architecture diagram](architecture.png)

Diagram adapted from Pravin Mishra's course, with Spaceship DNS in place of Route 53.
The form request is sent from the visitor's browser to API Gateway, not by S3 itself.

## Services
S3, CloudFront, Certificate Manager, API Gateway, Lambda (Node.js),
DynamoDB, SES, IAM, CloudWatch

## My changes
Used my own Spaceship domain and DNS instead of Route 53.

## Lambda environment variables
TABLE_NAME, RECEIVER_EMAIL, SENDER_EMAIL

## Screenshots
The site may be taken offline to avoid AWS charges.

### Home page
![Home page](screenshots/01-home.png)

### Form success message
![Form success message](screenshots/02-form-success.png)

### Email received
![Email received](screenshots/03-email.png)

### S3 bucket
![S3 bucket](screenshots/04-s3.png)

### CloudFront distribution
![CloudFront distribution](screenshots/05-cloudfront.png)

### SSL certificate
![SSL certificate](screenshots/06-certificate.png)

### API Gateway
![API Gateway](screenshots/07-api-gateway.png)

### Lambda function
![Lambda function](screenshots/08-lambda.png)

### DynamoDB items
![DynamoDB items](screenshots/09-dynamodb.png)

### SES verified identity
![SES verified identity](screenshots/10-ses.png)

### IAM role
![IAM role](screenshots/11-iam.png)

### CloudWatch logs
![CloudWatch logs](screenshots/12-cloudwatch.png)

## Credit
Based on Project 1 of Pravin Mishra's Udemy course
"Master AWS Cloud Engineering with 5 Project".
