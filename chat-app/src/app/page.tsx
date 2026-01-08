"use client";

import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  Stack,
} from "@chakra-ui/react";
import { MessageSquare, Shield, Zap, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactElement } from "react";

// --- Types ---
interface FeatureProps {
  title: string;
  text: string;
  icon: ReactElement;
}

// --- Helper Component: Feature ---
const Feature = ({ title, text, icon }: FeatureProps) => {
  return (
    <Stack
      bg={"white"}
      p={6}
      rounded="xl"
      border="1px solid"
      borderColor={"gray.200"}
      boxShadow="sm"
      _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
      transition="all 0.2s"
    >
      <Flex
        w={12}
        h={12}
        align="center"
        justify="center"
        rounded="lg"
        bg="teal.50"
        color="teal.600"
        mb={2}
      >
        {icon}
      </Flex>
      <Text fontWeight={600}>{title}</Text>
      <Text color={"gray.500"}>{text}</Text>
    </Stack>
  );
};

// --- Main Page Component ---
export default function SimpleChatLanding() {
  const router = useRouter();
  const loginAction = () => {
    router.push("/login");
  };
  return (
    <Box minH="100vh" bg="gray.50">
      {/* 1. Header / Navigation */}
      <Box bg="white" boxShadow="sm" py={4}>
        <Container maxW="container.xl">
          <Flex justify="space-between" align="center">
            {/* Logo */}
            <Flex align="center" gap={2}>
              <Box bg="teal.600" p={1.5} rounded="md">
                <MessageSquare color="white" size={20} />
              </Box>
              <Text fontWeight="bold" fontSize="lg">
                Nexus
              </Text>
            </Flex>

            {/* Simple Actions */}
            <Stack direction="row" gap={4}>
              <Button
                variant="ghost"
                display={{ base: "none", md: "inline-flex" }}
                fontSize={"md"}
                onClick={loginAction}
              >
                Log In
              </Button>
              <Button
                colorScheme="teal"
                rounded="full"
                px={6}
                onClick={loginAction}
              >
                Sign Up
              </Button>
            </Stack>
          </Flex>
        </Container>
      </Box>

      {/* 2. Hero Section */}
      <Container maxW="container.xl" pt={20} pb={16}>
        <Stack gap={8} alignItems="center" textAlign="center">
          <Heading
            fontSize={{ base: "4xl", md: "6xl" }}
            fontWeight="extrabold"
            lineHeight="1.2"
          >
            Messaging for the <br />
            <Text as="span" color="teal.600">
              modern world
            </Text>
          </Heading>
          <Text color="gray.500" fontSize={{ base: "lg", md: "xl" }} maxW="2xl">
            Nexus connects you with friends and family instantly. Secure, fast,
            and completely free. Experience the new standard of communication.
          </Text>
          <Stack
            direction={{ base: "column", sm: "row" }}
            gap={4}
            w="full"
            justify="center"
          >
            <Button
              size="lg"
              colorScheme="teal"
              rounded="full"
              px={8}
              h={14}
              onClick={loginAction}
            >
              Start Chatting Now
            </Button>
            <Button size="lg" variant="outline" rounded="full" px={8} h={14}>
              Learn More
            </Button>
          </Stack>
        </Stack>
      </Container>

      {/* 3. Features Grid */}
      <Container maxW="container.xl" py={16}>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={10}>
          <Feature
            icon={<Shield size={24} />}
            title="Secure by Default"
            text="End-to-end encryption ensures your conversations stay private. No prying eyes, ever."
          />
          <Feature
            icon={<Zap size={24} />}
            title="Lightning Fast"
            text="Optimized for speed. Send messages, photos, and videos instantly, even on slow networks."
          />
          <Feature
            icon={<Globe size={24} />}
            title="Global Access"
            text="Stay connected wherever you are. Syncs seamlessly across your phone, tablet, and desktop."
          />
        </SimpleGrid>
      </Container>

      {/* 4. Simple Footer */}
      <Box borderTop="1px solid" borderColor="gray.200" bg="white" py={8}>
        <Container maxW="container.xl">
          <Flex
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            align="center"
          >
            <Text fontSize="sm" color="gray.500">
              © 2024 Nexus Inc. All rights reserved.
            </Text>
            <Stack direction="row" gap={6} mt={{ base: 4, md: 0 }}>
              <Text
                fontSize="sm"
                color="gray.500"
                cursor="pointer"
                _hover={{ color: "teal.600" }}
              >
                Privacy
              </Text>
              <Text
                fontSize="sm"
                color="gray.500"
                cursor="pointer"
                _hover={{ color: "teal.600" }}
              >
                Terms
              </Text>
              <Text
                fontSize="sm"
                color="gray.500"
                cursor="pointer"
                _hover={{ color: "teal.600" }}
              >
                Twitter
              </Text>
            </Stack>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
}
