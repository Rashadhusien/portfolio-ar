import { z } from "zod";
import { isSafeImageSrc, isSafeLink, isSafeMediaSrc } from "./url-checks";

export { isSafeImageSrc, isSafeLink, isSafeMediaSrc };

export const safeLink = (message: string) =>
  z.string().trim().min(1, message).refine(isSafeLink, { message: "رابط غير صالح" });

export const safeImageSrc = (message: string) =>
  z
    .string()
    .trim()
    .min(1, message)
    .refine(isSafeImageSrc, {
      message: "يجب أن تكون الصورة ملفًا محليًا أو رابط Cloudinary",
    });

export const safeMediaSrc = (message: string) =>
  z
    .string()
    .trim()
    .min(1, message)
    .refine(isSafeMediaSrc, { message: "رابط الفيديو غير صالح" });
