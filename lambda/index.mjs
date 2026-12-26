import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "crypto";

const REGION = "ap-south-1";
const TABLE_NAME = process.env.TABLE_NAME || "ContactMessages";
const RECEIVER = process.env.RECEIVER_EMAIL;
const SENDER = process.env.SENDER_EMAIL;

const ses = new SESClient({ region: REGION });
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({ region: REGION }));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const corsHeaders = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "https://epicreads.harshanakarunarathne.com",
    "Access-Control-Allow-Methods": "OPTIONS,POST",
    "Access-Control-Allow-Headers": "Content-Type"
};

const reply = (statusCode, data) => ({
    statusCode,
    headers: corsHeaders,
    body: JSON.stringify(data)
});

export const handler = async (event) => {
    // Do not log the whole event: it contains visitors' personal details
    console.log("Contact request received");

    try {
        const body =
            typeof event?.body === "string"
                ? JSON.parse(event.body)
                : (event?.body ?? event ?? {});

        const { name = "", phone = "", email = "", message = "" } = body;

        if ([name, phone, email, message].some((v) => typeof v !== "string")) {
            return reply(400, { error: "Invalid input" });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanPhone = phone.trim();
        const cleanMessage = message.trim();

        if (!cleanName || !EMAIL_RE.test(cleanEmail)) {
            return reply(400, { error: "Valid name and email are required" });
        }

        const id = randomUUID();
        const ts = new Date().toISOString();

        // 1. Save the contact submission in DynamoDB
        await ddb.send(new PutCommand({
            TableName: TABLE_NAME,
            Item: {
                id,
                name: cleanName,
                phone: cleanPhone,
                email: cleanEmail,
                message: cleanMessage,
                createdAt: ts
            }
        }));

        // 2. Send an email notification through SES
        await ses.send(new SendEmailCommand({
            Source: SENDER,
            Destination: { ToAddresses: [RECEIVER] },
            ReplyToAddresses: [cleanEmail],
            Message: {
                Subject: { Data: `EpicReads Contact: ${cleanName}`, Charset: "UTF-8" },
                Body: {
                    Text: {
                        Data: [
                            `Name: ${cleanName}`,
                            `Phone: ${cleanPhone}`,
                            `Email: ${cleanEmail}`,
                            `Message: ${cleanMessage}`,
                            `Submission ID: ${id}`,
                            `Time: ${ts}`
                        ].join("\n"),
                        Charset: "UTF-8"
                    }
                }
            }
        }));

        return reply(200, { success: true, id });
    } catch (err) {
        console.error("Backend error:", err);
        return reply(500, { error: "Unable to process your request" });
    }
};
