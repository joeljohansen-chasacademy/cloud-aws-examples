import { readFile } from "fs/promises";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import "dotenv/config";

// 1. Initiera klient
const s3 = new S3Client({
	region: process.env.AWS_REGION,
	credentials: {
		accessKeyId: process.env.AWS_ACCESS_KEY_ID,
		secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
	},
});

// 2. Ladda upp en fil
async function uploadFile() {
	const file = await readFile("./test.md");

	const command = new PutObjectCommand({
		Bucket: process.env.S3_BUCKET_NAME,
		Key: "demo/test.md", // pathen i din bucket
		Body: file,
		ContentType: "text/plain",
	});

	const response = await s3.send(command);
	console.log("Upload complete:", response);
}

uploadFile().catch(console.error);
