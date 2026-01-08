"use client";

import { useState, useEffect } from "react";
import FooterComponent from "@/component/Footer";
import HeaderComponent from "@/component/Header";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import axiosInstance from "@/lib/axiosInstance";
import { SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormSchema, schema } from "@/util/schema";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUserInfo } from "@/Redux/slices/userInfoSlice";
import { useSelector } from "react-redux";
import { RootState } from "@/Redux/store";
import {
  Flex,
  Heading,
  VStack,
  Image as ChakraImage,
  Input,
  Button,
  Field,
  Box,
} from "@chakra-ui/react";

export default function ProfilePage() {
  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.userInfo.value);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<FormSchema>({
    resolver: yupResolver(schema),
  });

  // Watch file input to show live preview
  const watchFile = watch("photo");

  useEffect(() => {
    if (watchFile && watchFile[0]) {
      const file = watchFile[0];
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

      // Clean up the old preview URL to avoid memory leaks
      return () => URL.revokeObjectURL(previewUrl);
    }
  }, [watchFile]);

  const onSubmit: SubmitHandler<FormSchema> = async (data) => {
    try {
      const formData = new FormData();
      const formDataArr = [
        "photo",
        "firstName",
        "lastName",
        "countryCode",
        "mobile",
      ];

      formDataArr.forEach((item) => {
        formData.append(
          item,
          item == "photo"
            ? data.photo && data.photo[0]
            : item == "countryCode" || item == "mobile"
            ? userInfo[item]
            : (data as any)[item]
        );
      });

      const response = await axiosInstance.post(`/profileUpload`, formData);

      dispatch(
        setUserInfo({
          ...userInfo,
          id: response.data.user.id,
          name: data.firstName,
          lastName: data.lastName,
          profilePicture: response.data,
        })
      );
      toast.success("Profile saved successfully!");
      localStorage.setItem("token", response.data.token);
      reset();
      setPreview(null);
      router.push("/dashboard");
    } catch (error) {
      console.error("Error while uploading:", error);
      toast.error("Something went wrong while saving your profile!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-500 to-teal-600 flex flex-col">
      <HeaderComponent />
      <Flex flex={1} align="center" justify="center" p={4}>
        <Box
          as="form"
          onSubmit={handleSubmit(onSubmit)}
          bg="white"
          rounded="xl"
          shadow="lg"
          p={8}
          w="90%"
          maxW="sm"
          textAlign="center"
        >
          <Heading as="h2" fontSize="xl" fontWeight="semibold" mb={6}>
            Complete Your Profile
          </Heading>

          {/* Photo Upload Section */}
          <VStack gap={2} mb={6} position="relative">
            {/* Profile Picture Circle */}
            <Flex
              w="24"
              h="24"
              rounded="full"
              border="2px solid"
              borderColor="teal.500"
              align="center"
              justify="center"
              bg="gray.50"
              overflow="hidden"
            >
              {preview ? (
                <ChakraImage
                  src={preview}
                  alt="Profile Photo"
                  objectFit="cover"
                  w="full"
                  h="full"
                  rounded="full"
                />
              ) : (
                <Field.Root>
                  <Field.Label
                    htmlFor="photo"
                    cursor="pointer"
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    color="gray.500"
                    w="full"
                    h="full"
                  >
                    <Box as={Plus} w="8" h="8" mb={1} />
                  </Field.Label>
                </Field.Root>
              )}
            </Flex>

            <Input
              id="photo"
              type="file"
              accept="image/*"
              {...register("photo")}
              display="none"
            />
            <Field.Root>
              <Field.Label
                htmlFor="photo"
                mt={2}
                fontSize="sm"
                color="teal.600"
                display="flex"
                flexDirection="column"
                alignItems="center"
                w="full"
                h="full"
                justifyContent="center"
                cursor="pointer"
                _hover={{ textDecoration: "underline" }}
              >
                Upload Photo
              </Field.Label>
            </Field.Root>

            {/* Photo Error Message */}
            <Field.Root invalid={!!errors.photo} mt={0}>
              <Field.ErrorText
                display="flex"
                flexDirection="column"
                alignItems="center"
                w="full"
                h="full"
                justifyContent="center"
              >
                {errors.photo?.message as string}
              </Field.ErrorText>
            </Field.Root>
          </VStack>

          {/* Name Fields (Grouped) */}
          <VStack gap={4}>
            {/* First Name */}
            <Field.Root invalid={!!errors.firstName}>
              <Input
                type="text"
                placeholder="First Name"
                {...register("firstName")}
                w="full"
                borderWidth="1px"
                borderColor="gray.300"
                rounded="md"
                p={2}
                _focus={{ ring: 2, ringColor: "teal.400" }}
              />
              <Field.ErrorText justifyContent="center" mt={1}>
                {errors.firstName?.message as string}
              </Field.ErrorText>
            </Field.Root>

            {/* Last Name */}
            <Field.Root invalid={!!errors.lastName}>
              <Input
                type="text"
                placeholder="Last Name"
                {...register("lastName")}
                w="full"
                borderWidth="1px"
                borderColor="gray.300"
                rounded="md"
                p={2}
                _focus={{ ring: 2, ringColor: "teal.400" }}
              />
              <Field.ErrorText justifyContent="center" mt={1}>
                {errors.lastName?.message as string}
              </Field.ErrorText>
            </Field.Root>
          </VStack>

          {/* Save Button */}
          <Button
            type="submit"
            mt={6}
            bg="teal.600"
            color="white"
            w="full"
            py={2}
            rounded="md"
            _hover={{ bg: "teal.700" }}
            transition="background 0.2s"
          >
            Save
          </Button>
        </Box>
      </Flex>
      <FooterComponent />
    </div>
  );
}
