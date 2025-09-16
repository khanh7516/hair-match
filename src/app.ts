import {
  RekognitionClient,
  DetectFacesCommand,
  DetectLabelsCommand,
} from "@aws-sdk/client-rekognition";
import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";

// AWS Rekognition client
const rekognition = new RekognitionClient({ region: "ap-southeast-1" });

// Gemini client
const genAI = new GoogleGenerativeAI("my_key");

async function analyzeProfile(imagePath: string) {
  const imageBytes = fs.readFileSync(imagePath);

  // Detect face attributes
  const faceCmd = new DetectFacesCommand({
    Image: { Bytes: imageBytes },
    Attributes: ["ALL"],
  });
  const faceRes = await rekognition.send(faceCmd);

  // Detect labels (for hair, accessories, etc.)
  const labelCmd = new DetectLabelsCommand({
    Image: { Bytes: imageBytes },
    MaxLabels: 50,
    MinConfidence: 50,
  });
  const labelRes = await rekognition.send(labelCmd);

  // get info of the first detected face
  const face = faceRes.FaceDetails?.[0];
  const faceInfo = {
    gender: face?.Gender?.Value,
    ageRange: `${face?.AgeRange?.Low}-${face?.AgeRange?.High}`,
    beard: face?.Beard?.Value,
    mustache: face?.Mustache?.Value,
    sunglasses: face?.Sunglasses?.Value,
    emotions: face?.Emotions?.slice(0, 2).map((e) => e.Type),
    eyesOpen: face?.EyesOpen?.Value,
    mouthOpen: face?.MouthOpen?.Value,
  };

  // Extract hair-related labels
  const hairLabels = labelRes.Labels?.filter(
    (l: any) =>
      l.Name.toLowerCase().includes("hair") ||
      l.Parents?.some((p: any) => p.Name.toLowerCase() === "hair")
  );

  const hairInfo = {
    detected: hairLabels && hairLabels.length > 0,
    style: hairLabels?.find((l: any) => l.Name !== "Hair")?.Name,
    color: hairLabels?.find((l: any) => l.Name.toLowerCase().includes("black"))
      ? "Black"
      : hairLabels?.find((l: any) => l.Name.toLowerCase().includes("brown"))
      ? "Brown"
      : null,
  };

  const profile = {
    face: faceInfo,
    hair: hairInfo,
  };

  console.log("Profile:", JSON.stringify(profile, null, 2));

  // call Gemini to suggest hairstyles
  const hairstyles = await suggestHairstyles(profile);
  console.log("Hairstyle Suggestions:", hairstyles);
}

async function suggestHairstyles(profile: any) {
const prompt = `
You are a professional men's hairstylist. 
Analyze the following profile and suggest hairstyle ideas that truly match the person's 
age, face features, and overall vibe.

Profile:
${JSON.stringify(profile, null, 2)}

Requirements:
- The person is a ${profile.face.gender}, age range ${profile.face.ageRange}, with ${profile.hair.style.toLowerCase()}.
- He has no beard or mustache, no sunglasses, eyes open, and a calm but slightly serious/disgusted facial expression.
- Hairstyles should look modern, stylish, and appropriate for someone in his 20s.
- Include a mix of clean professional looks, trendy casual styles, and some bold options for night-out/fashion.
- Consider what flatters a youthful face and makes him look confident.

Return ONLY valid JSON with this format:
{
  "hairstyles": [
    "Style 1",
    "Style 2",
    ...
  ]
}
`;

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const result = await model.generateContent(prompt);
  let text = result.response.text();

  // 🔥 Strip markdown fences if present
  text = text.replace(/```json|```/g, "").trim();

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    // Fallback: try to extract "hairstyles" manually
    const matches = text.match(/"([^"]+)"/g);
    parsed = {
      error: "Gemini output not clean JSON",
      raw: text,
      hairstyles: matches?.map((m) => m.replace(/"/g, "")) || [],
    };
  }

  return parsed;
}


// Run test
analyzeProfile("./me.jpg");
