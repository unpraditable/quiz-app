import axios from "axios";
import { ResultResponse, SubmitResponse } from "./types";

export const submitTest = async (
  answers: Record<string, string>,
): Promise<SubmitResponse> => {
  const res = await axios.post("/api/test/submit", { answers });
  return res.data;
};

export const getResult = async (taskId: string): Promise<ResultResponse> => {
  const res = await axios.get(`/api/test/result/${taskId}`);
  return res.data;
};
