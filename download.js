import { writeFile } from "fs/promises";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import "dotenv/config";

// 1. Initiera samma S3-klient som för upload
const s3 = new S3Client({
	region: process.env.AWS_REGION,
	credentials: {
		accessKeyId: process.env.AWS_ACCESS_KEY_ID,
		secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
	},
});

// 2. Helper: stream -> buffer
async function streamToBuffer(stream) {
	return await new Promise((resolve, reject) => {
		const chunks = [];
		stream.on("data", (chunk) => chunks.push(chunk));
		stream.on("error", reject);
		stream.on("end", () => resolve(Buffer.concat(chunks)));
	});
}

// 3. Ladda ner filen från S3 och spara lokalt
async function downloadFile() {
	// Detta måste matcha exakt samma Key som du laddade upp
	const key = "demo/test.md";

	const command = new GetObjectCommand({
		Bucket: process.env.S3_BUCKET_NAME,
		Key: key,
	});

	const response = await s3.send(command);

	// response.Body är en stream → gör den till en buffer
	const fileBuffer = await streamToBuffer(response.Body);

	// Spara ner lokalt med ett nytt namn för att se att det funkar
	await writeFile("./downloaded-test.md", fileBuffer);

	console.log("Download complete. Saved as downloaded-test.md");
}

downloadFile().catch(console.error);
