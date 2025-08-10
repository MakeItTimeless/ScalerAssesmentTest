"use server";

import { redirect } from "next/navigation";
import { questions, roadmaps } from "@/lib/data";

export interface FormState {
  message: string | null;
  error: boolean;
}

export async function submitAssessment(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const careerGoal = formData.get("careerGoal") as string;
  const answers = questions.map((_, index) =>
    formData.get(`question-${index}`)
  );

  if (!name || !email || !careerGoal || answers.some((a) => !a)) {
    return { message: "Please fill out all fields.", error: true };
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { message: "Invalid email address.", error: true };
  }
  
  if (!Object.keys(roadmaps).includes(careerGoal)) {
    return { message: "Invalid career goal selected.", error: true };
  }

  // In a real-world application, you would save the submission to a database like Firestore here.
  // const submissionData = {
  //   name,
  //   email,
  //   careerGoal,
  //   answers,
  //   roadmap: roadmaps[careerGoal],
  //   createdAt: new Date(),
  // };
  // const docRef = await db.collection('assessments').add(submissionData);

  // A slight delay to simulate network latency and processing.
  await new Promise(resolve => setTimeout(resolve, 1000));

  redirect(`/roadmap/${careerGoal}`);
}
