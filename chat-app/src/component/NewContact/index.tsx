"use client";

import { useEffect, useState } from "react";
import { Phone, ArrowRight, CheckCircle, Cross, X } from "lucide-react";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { setUserInfo } from "@/Redux/slices/userInfoSlice";
import axiosInstance from "@/lib/axiosInstance";
import { useForm, SubmitHandler } from "react-hook-form";
import { NewContactSchema } from "@/util/schema";
import { useSelector } from "react-redux";
import {
  Flex,
  Box,
  VStack,
  Text,
  Heading,
  Input,
  Button,
  HStack,
  Spinner,
  Container,
  IconButton,
} from "@chakra-ui/react";
import { handlePostApi } from "@/service/apiHandler";

interface countryCode {
  id: number;
  countryCode: string;
}
interface NewContactProps {
  setContactFormOpen: (open: boolean) => void;
  contactFormOpen: boolean;
}

export default function NewContact({
  setContactFormOpen,
  contactFormOpen,
}: NewContactProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState<countryCode[]>([]);
  const userInfo = useSelector((state: RootState) => state.userInfo.value);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setError,
  } = useForm<NewContactSchema>({
    defaultValues: {
      countryCode: "+91",
    },
  });

  const watchPhone = watch("mobile");
  const watchName = watch("name");

  const fetchCountryCodes = async () => {
    try {
      const response = await axiosInstance.get("/countryCode");
      setCountryCode(response.data.countryCodeInfo);
    } catch (error) {
      console.log("Error from getting country code:", error);
    }
  };

  useEffect(() => {
    fetchCountryCodes();
  }, []);

  const onSubmit: SubmitHandler<NewContactSchema> = async (data) => {
    try {
      setLoading(true);
      const postData = {
        ownerUserId: userInfo.id,
        name: data.name,
        mobile: data.mobile,
        countryCode: data.countryCode,
      };

      const response = await handlePostApi("/saveContact", postData);
      console.log("Response ::", response);
      setContactFormOpen(!contactFormOpen);

      setLoading(false);
    } catch (error: any) {
      console.error("Save error:", error);
      if (error.status === 403) {
        setLoading(false);
        setError("mobile", {
          type: "manual",
          message: error.response.data.error?.[0] || "Error saving contact",
        });
      }
    }
  };

  return (
    <Container
      maxW={{
        base: "90%", // mobile
        sm: "80%", // small screens
        md: "md", // tablets
        lg: "lg", // desktop
      }}
      py={{ base: 4, md: 10 }}
    >
      <Box
        bg="white"
        p={8}
        borderRadius="lg"
        boxShadow="lg"
        position={"relative"}
      >
        <IconButton
          variant="ghost"
          position={"absolute"}
          top={2}
          right={2}
          onClick={() => setContactFormOpen(!contactFormOpen)}
        >
          <X size={24} />
        </IconButton>
        <VStack gap={6} align="stretch">
          <VStack gap={2} textAlign="center">
            <Heading size="lg" color="teal.500">
              New Contact
            </Heading>
          </VStack>

          <VStack
            as="form"
            onSubmit={handleSubmit(onSubmit)}
            gap={6}
            align="stretch"
          >
            {/* Name Field */}
            <Box>
              <Input
                placeholder="Enter full name"
                size="lg"
                borderBlockColor={"blue.500"}
                borderWidth="1px"
                borderColor="gray.300"
                rounded="lg"
                _focus={{
                  ring: 2,
                  ringColor: "blue.500",
                  borderColor: "transparent",
                }}
                {...register("name")}
              />
              {errors.name && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.name.message}
                </Text>
              )}
            </Box>

            {/* Phone Field with Country Code */}
            <Box>
              <Flex gap={2}>
                <select
                  {...register("countryCode")}
                  className="w-[15%] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white text-gray-700 py-3 px-3 text-sm"
                >
                  {countryCode?.length > 0 ? (
                    countryCode.map((item: countryCode) => (
                      <option key={item.id} value={item.countryCode}>
                        {item.countryCode}
                      </option>
                    ))
                  ) : (
                    <option value="+91">Loading...</option>
                  )}
                </select>

                <Flex position="relative" flex={1}>
                  <Box
                    as={Phone}
                    position="absolute"
                    left="12px"
                    top="50%"
                    transform="translateY(-50%)"
                    w="5"
                    h="5"
                    color="gray.400"
                    zIndex={1}
                  />
                  <Input
                    type="tel"
                    {...register("mobile")}
                    placeholder="Enter mobile number"
                    pl="12"
                    pr="4"
                    py={3}
                    size="lg"
                    borderWidth="1px"
                    max={10}
                    borderColor="gray.300"
                    rounded="lg"
                    _focus={{
                      ring: 2,
                      ringColor: "teal.500",
                      borderColor: "transparent",
                    }}
                    onInput={(e) => {
                      const target = e.target as HTMLInputElement;
                      if (target.value.length > 10) {
                        target.value = target.value.slice(0, 10);
                      }
                    }}
                  />
                </Flex>
              </Flex>
              {errors.mobile && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.mobile.message}
                </Text>
              )}
            </Box>

            {/* Submit Button */}
            <Button
              type="submit"
              colorScheme="teal"
              size="lg"
              w="full"
              py={4}
              rounded="lg"
              fontWeight="semibold"
              transition="all 0.2s"
              _hover={{ bg: "teal.600" }}
              loading={loading}
              loadingText="Saving..."
              disabled={
                isSubmitting || watchPhone?.length !== 10 || !watchName?.trim()
              }
            >
              {loading ? (
                <HStack gap={2}>
                  <Spinner size="sm" color="white" />
                  <Text>Saving...</Text>
                </HStack>
              ) : (
                <HStack gap={2} className="group">
                  <Text>Save Contact</Text>
                </HStack>
              )}
            </Button>
          </VStack>
        </VStack>
      </Box>
    </Container>
  );
}
