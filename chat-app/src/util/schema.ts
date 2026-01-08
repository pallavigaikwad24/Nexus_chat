import * as yup from "yup";

export const schema = yup.object({
  photo: yup
    .mixed<FileList>()
    .required("Photo is required!")
    .test(
      "file-required",
      "Photo is required",
      (value) => !!value && (value as FileList).length > 0
    )
    .test("file-size", "File size should be less than 2MB", (value) =>
      value && value[0] ? value[0].size <= 2 * 1024 * 1024 : true
    ),
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
});

export type FormSchema = yup.InferType<typeof schema>;

export const sendOtpSchema = yup.object({
  mobile: yup
    .string()
    .required("Mobile is required")
    .matches(/^[0-9]{10}$/, "Enter valid mobile number!"),
  countryCode: yup.string().required("Country code is required!"),
});

export type SendOtpSchema = yup.InferType<typeof sendOtpSchema>;

export const newContactSchema = yup.object({
  name: yup.string().required("Name is required!"),
  mobile: yup
    .string()
    .required("Mobile is required")
    .matches(/^[0-9]{10}$/, "Enter valid mobile number!"),
  countryCode: yup.string().required("Country code is required!"),
});

export type NewContactSchema = yup.InferType<typeof newContactSchema>;

export const getMessagesSchema = yup.object({
  senderId: yup.string().required("Sender ID is required!"),
  receiverId: yup.string().required("Receiver ID is required!"),
});

export type GetMessagesSchema = yup.InferType<typeof getMessagesSchema>;

export const verifyOtpSchema = yup.object({
  OTP: yup
    .string()
    .required("OTP is required!")
    .matches(/^[0-9]{6}$/, "Enter valid OTP!"),
  mobile: yup
    .string()
    .required("Mobile is required")
    .matches(/^[0-9]{10}$/, "Enter valid mobile number!"),
  countryCode: yup.string().required("Country code is required!"),
});

export type VerifyOtpSchema = yup.InferType<typeof verifyOtpSchema>;

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes

export const fileUploadSchema = yup.object({
  file: yup
    .mixed<File>()
    .test(
      "fileSize",
      "Please upload a file smaller than 5 MB",
      (file) => !!file && file.size <= MAX_FILE_SIZE
    ),
});

export type FileUploadSchema = yup.InferType<typeof fileUploadSchema>;
