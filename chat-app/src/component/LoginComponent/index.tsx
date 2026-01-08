"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone, ArrowRight, FormInputIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "@/Redux/store";
import { setUserInfo } from "@/Redux/slices/userInfoSlice";
import axiosInstance from "@/lib/axiosInstance";
import HeaderComponent from "../Header";
import FooterComponent from "../Footer";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { SendOtpSchema } from "@/util/schema";
import { useSelector } from "react-redux";
// import { setCache } from "@/service/redisService";
import "./style.css";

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
  Link,
} from "@chakra-ui/react";

interface countryCode {
  id: number;
  countryCode: string;
}
function NexusLogin() {
  const dispatch = useDispatch<AppDispatch>();
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState([]);
  const router = useRouter();

  const userInfo = useSelector((state: RootState) => state.userInfo.value);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError,
  } = useForm<SendOtpSchema>({
    defaultValues: {
      countryCode: "+91",
    },
  });
  const watchPhone = watch("mobile");

  const fetchCountryCodes = async () => {
    try {
      const response = await axiosInstance.get("/countryCode");
      setCountryCode(response.data.countryCodeInfo);
    } catch (error) {
      console.log("Error from getting country code:", error);
      return;
    }
  };

  useEffect(() => {
    fetchCountryCodes();
  }, []);

  const onSubmit: SubmitHandler<SendOtpSchema> = async (data) => {
    if (data.mobile && agreed) {
      try {
        setLoading(true);
        await axiosInstance.post("/sendOtp", {
          countryCode: data.countryCode,
          mobile: data.mobile,
        });
        dispatch(
          setUserInfo({
            ...userInfo,
            mobile: data.mobile,
            countryCode: data.countryCode,
          })
        );
        setLoading(false);
        router.push("/verification");
      } catch (error: any) {
        console.error("Navigation error:", error.status);
        if (error.status == 403) {
          setLoading(false);
          setError("mobile", {
            type: "manual",
            message: error.response.data.error[0],
          });
          return;
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-500 to-teal-600 flex flex-col">
      {/* Header */}
      <HeaderComponent />

      {/* Main Content */}
      <Flex flex={1} align="center" justify="center" p={4}>
        <Box bg="white" rounded="lg" shadow="2xl" w="full" maxW="md" p={8}>
          <VStack gap={2} textAlign="center" mb={8}>
            <Flex
              bg="teal.500"
              w="20"
              h="20"
              rounded="full"
              align="center"
              justify="center"
              mx="auto"
              mb={4}
            >
              <Box as={MessageCircle} w="40px" h="40px" color="white" />
            </Flex>
            <Heading
              as="h2"
              fontSize="2xl"
              fontWeight="semibold"
              color="gray.800"
            >
              Welcome to Nexus
            </Heading>
            <Text color="gray.500" fontSize="sm">
              Enter your mobile number to get started
            </Text>
          </VStack>

          <VStack
            as="form"
            onSubmit={handleSubmit(onSubmit)}
            gap={6}
            align="stretch"
          >
            <Flex gap={2}>
              <select
                {...register("countryCode")}
                className=" border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white text-gray-700"
              >
                {countryCode.length > 0 ? (
                  countryCode.map((item: countryCode) => (
                    <option key={item.id} value={item.countryCode}>
                      {item.countryCode}
                    </option>
                  ))
                ) : (
                  <option value="+91">
                    Loading...
                    {/* <div className="loader"></div> */}
                  </option>
                )}
              </select>

              <Flex position="relative" flex={1}>
                <Box
                  as={Phone}
                  position={"absolute"}
                  ml={"10px"}
                  mt={"10px"}
                  w="20px"
                  h="20px"
                  color="gray.400"
                />
                <Input
                  type="number"
                  {...register("mobile")}
                  placeholder="Enter mobile number"
                  pl="10"
                  pr="4"
                  py={3}
                  borderWidth="1px"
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
              <Text color="red.500" fontSize="sm" mt={1} ml={1}>
                {errors.mobile.message}
              </Text>
            )}
            <Box mb={2}>
              <Flex align="center" justify="center" gap={2} cursor="pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className=" w-4 h-4 text-teal-500 border-gray-300 rounded focus:ring-teal-500"
                />
                <Text as="span" fontSize="xs" color="gray.600">
                  I agree to Nexus's{" "}
                  <Link
                    href="#"
                    color="teal.500"
                    _hover={{ textDecoration: "underline" }}
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="#"
                    color="teal.500"
                    _hover={{ textDecoration: "underline" }}
                  >
                    Privacy Policy
                  </Link>
                </Text>
              </Flex>
            </Box>

            <Button
              type="submit"
              colorScheme="teal"
              w="full"
              py={3}
              rounded="lg"
              fontWeight="semibold"
              transition="all 0.2s"
              _hover={{ bg: "teal.600" }}
              disabled={!agreed || watchPhone?.length !== 10 || loading}
            >
              {loading ? (
                <HStack gap={2}>
                  <Text>Sending OTP...</Text>
                  <Spinner size="sm" color="white" />
                </HStack>
              ) : (
                <HStack gap={2} className="group">
                  <Text>Continue</Text>
                  <Box
                    as={ArrowRight}
                    w="20px"
                    h="20px"
                    transition="transform 0.2s"
                    _groupHover={{ transform: "translateX(4px)" }}
                  />
                </HStack>
              )}
            </Button>
          </VStack>

          <Box mt={6} textAlign="center">
            <Text fontSize="xs" color="gray.500">
              Nexus will send you an SMS verification code.
              <br />
              Carrier charges may apply.
            </Text>
          </Box>
        </Box>
      </Flex>

      {/* Footer */}
      <FooterComponent />
    </div>
  );
}

export default NexusLogin;
