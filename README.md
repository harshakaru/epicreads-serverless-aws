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
User -> Spaceship DNS -> CloudFront (HTTPS) -> S3 (static site)
Ebook request form -> API Gateway -> Lambda -> DynamoDB and SES
Logs -> CloudWatch

## Services
S3, CloudFront, Certificate Manager, API Gateway, Lambda (Node.js),
DynamoDB, SES, IAM, CloudWatch

## My changes
Used my own Spaceship domain and DNS instead of Route 53.

## Lambda environment variables
TABLE_NAME, RECEIVER_EMAIL, SENDER_EMAIL

## Demo
The site may be taken offline to avoid AWS charges.

![Home page](screenshots/home.png)
![Ebook request form](screenshots/form.png)
![Email received](screenshots/email.png)

## Credit
Based on Project 1 of Pravin Mishra's Udemy course
"Master AWS Cloud Engineering with 5 Project".
