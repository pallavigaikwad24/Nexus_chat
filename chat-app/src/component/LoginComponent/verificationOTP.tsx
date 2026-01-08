"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, RefreshCw } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/Redux/store";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import { useRouter } from "next/navigation";
import HeaderComponent from "@/component/Header";
import FooterComponent from "@/component/Footer";
import toast from "react-hot-toast";
import { setUserInfo } from "@/Redux/slices/userInfoSlice";
import { For } from "million/react";
import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Input,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";

export default function VerificationOTP() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);
  const userInfo = useSelector((state: RootState) => state.userInfo.value);
  const dispatch = useDispatch();

  const phoneNumber = userInfo.countryCode + userInfo.mobile;
  const router = useRouter();
  useEffect(() => {
    if (!phoneNumber) {
      return router.push("/login");
    }
    // Focus first input on mount
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    // Timer countdown
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all digits entered
    if (newCode.every((digit) => digit !== "") && index === 5) {
      handleVerify(newCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newCode = [...code];
    pastedData.split("").forEach((digit, i) => {
      if (i < 6) newCode[i] = digit;
    });
    setCode(newCode);

    // Focus last filled input
    const lastIndex = Math.min(pastedData.length, 5);
    inputRefs.current[lastIndex]?.focus();

    // Auto-verify if complete
    if (pastedData.length === 6) {
      handleVerify(newCode);
    }
  };

  const handleVerify = async (codeArray: string[]) => {
    setIsVerifying(true);
    setIsError(false);
    const verificationCode = codeArray.join("");

    try {
      const result = await axiosInstance.post("/OTPVerify", {
        mobile: userInfo.mobile,
        countryCode: userInfo.countryCode,
        OTP: verificationCode,
      });

      setIsVerifying(false);
      toast.success("Mobile number verified successfully!");
      const baseUser = result?.data?.user?.user ?? userInfo;
      dispatch(
        setUserInfo({
          ...baseUser,
          isVerified: true,
        })
      );

      if (result.data.isExistingUser) {
        localStorage.setItem("token", result.data.user.token);
        router.push("/dashboard");
      } else {
        router.push("/profile-setup");
      }
    } catch (error: any) {
      if (error.status == 401) {
        setIsError(true);
        setIsVerifying(false);
        setErrorMessage(error.response?.data?.error || "Something went wrong!");
        return;
      }
      setIsVerifying(false);
      console.log("Error from OTP verification::", error);
      toast.error("Something went wrong!");
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    setCode(["", "", "", "", "", ""]);
    setTimer(60);
    setCanResend(false);
    setIsError(false);
    inputRefs.current[0]?.focus();
    alert("Verification code sent!");
    try {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      await axiosInstance.post("/sendOtp", {
        mobile: phoneNumber,
        OTP: otp,
      });
    } catch (error) {
      console.log("Error while resending OTP:", error);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-500 to-teal-600 flex flex-col">
      {/* Header */}
      <HeaderComponent />

      {/* Main Content */}
      <Flex flex={1} align="center" justify="center" p={4}>
        {/* Replaces className="bg-white rounded-lg shadow-2xl w-full max-w-md p-8" */}
        <Box bg="white" rounded="lg" shadow="2xl" w="full" maxW="md" p={8}>
          {/* Header Section */}
          {/* Replaces className="text-center mb-8" */}
          <VStack gap={0} textAlign="center" mb={8}>
            {/* Icon Wrapper: Replaces className="bg-teal-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" */}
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
              {/* Icon: Replaces <MessageCircle className="w-10 h-10 text-white" /> */}
              <Box as={MessageCircle} w="40px" h="40px" color="white" />
            </Flex>

            {/* Heading: Replaces className="text-2xl font-semibold text-gray-800 mb-2" */}
            <Heading
              as="h2"
              fontSize="2xl"
              fontWeight="semibold"
              color="gray.800"
              mb={2}
            >
              Verify Your Number
            </Heading>

            {/* Subtext 1: Replaces className="text-gray-500 text-sm mb-1" */}
            <Text color="gray.500" fontSize="sm" mb={1}>
              Enter the 6-digit code we sent to
            </Text>

            {/* Phone Number: Replaces className="text-teal-600 font-semibold" */}
            <Text color="teal.600" fontWeight="semibold">
              {phoneNumber}
            </Text>
          </VStack>

          {/* Code Input Section */}
          {/* Replaces className="mb-6" */}
          <Box mb={6}>
            {/* Code Inputs Wrapper: Replaces className="flex justify-center gap-2 mb-4" */}
            <Flex justify="center" gap={2} mb={4}>
              {/* Assuming 'For' component renders the loop over 'code' array */}
              {/* You will need to replace this 'For' structure with a standard map function in production React */}
              <For each={code}>
                {(digit: string, index: number) => (
                  <Input
                    key={index}
                    ref={(el: HTMLInputElement | null) => {
                      if (inputRefs.current) {
                        inputRefs.current[index] = el;
                      }
                    }}
                    // Replaces className="w-12 h-14 text-center text-2xl font-semibold border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none transition-colors"
                    w="12"
                    h="14"
                    textAlign="center"
                    fontSize="2xl"
                    fontWeight="semibold"
                    borderWidth="2px"
                    borderColor="gray.300"
                    rounded="lg"
                    transition="all 0.15s"
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    disabled={isVerifying}
                  />
                )}
              </For>
            </Flex>

            {/* Error Message */}
            {isError && (
              // Replaces className="text-center text-red-600 text-sm font-medium"
              <Text
                textAlign="center"
                color="red.600"
                fontSize="sm"
                fontWeight="medium"
              >
                {errorMessage}
              </Text>
            )}

            {/* Verifying Spinner */}
            {isVerifying && (
              // Replaces className="text-center text-teal-600 text-sm font-medium"
              <HStack
                justify="center"
                gap={2}
                color="teal.600"
                fontSize="sm"
                fontWeight="medium"
              >
                <Spinner size="sm" />
                <Text>Verifying...</Text>
              </HStack>
            )}
          </Box>

          {/* Resend Section */}
          {/* Replaces className="text-center mb-6" */}
          <Box textAlign="center" mb={6}>
            {!canResend ? (
              // Timer Display
              // Replaces className="text-sm text-gray-600"
              <Text fontSize="sm" color="gray.600">
                Valid until 60 sec! {/* Replaces className="text-gray-400" */}
                <Text as="span" color="gray.400" ml={1}>
                  Resend in {formatTime(timer)}
                </Text>
              </Text>
            ) : (
              // Resend Button
              <Button
                onClick={handleResend}
                variant="ghost"
                colorScheme="teal" // Sets text color to teal.500/600, etc.
                fontSize="sm"
                fontWeight="semibold"
                mx="auto"
                transition="colors 0.15s"
                // leftIcon={<Box as={RefreshCw} w="4" h="4" />}
              >
                Resend Code
              </Button>
            )}
          </Box>

          {/* Divider (empty div in original) */}
          {/* Replaces <div className="text-center pt-4 border-t border-gray-200"></div> */}
          <Box pt={4} borderTop="1px solid" borderColor="gray.200" />

          {/* Info Text */}
          {/* Replaces className="mt-6 text-center" */}
          <Box mt={6} textAlign="center">
            {/* Replaces className="text-xs text-gray-500" */}
            <Text fontSize="xs" color="gray.500">
              Make sure you have a stable mobile network signal.
              <br />
              SMS charges may apply.
            </Text>
          </Box>
        </Box>
      </Flex>

      {/* Footer */}
      <FooterComponent />
    </div>
  );
}
