import { downloadFile } from "@/util/downloadFile";
import { formatFileSize } from "@/util/fileSize";
import { handleTime } from "@/util/handleTime";
import { chatType, userInfoInterface } from "@/util/typeFile";
import { Flex, Box, Text, HStack, IconButton } from "@chakra-ui/react";

import { Download, AlertCircleIcon, Ban } from "lucide-react";
import { ImageMsg } from "./ImageMsg";

interface ChatSpaceProps {
  msg: chatType;
  userInfo: userInfoInterface | null;
  bottomRef: any;
}
export const ChatSpace = ({ msg, userInfo, bottomRef }: ChatSpaceProps) => {
  const renderMessage = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;

    // Split the text into an array of strings and URL matches
    const parts = text.split(urlRegex);
    return parts.map((part, index) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={index}
            href={part.startsWith("www") ? `https://${part}` : part}
            style={{ color: "#01fc37ff", textDecoration: "underline" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };
  return (
    <Flex flexDir={"column"}>
      {msg.content.isSafe == false && msg.senderId === userInfo?.id && (
        <HStack color="red.500" fontSize="xs" fontWeight="bold">
          <AlertCircleIcon size={14} />
          <Text>Suspicious Link Detected</Text>
        </HStack>
      )}
      <Box
        maxW={{ base: "xs", md: "md", lg: "lg" }}
        mt={2}
        px={4}
        py={2}
        rounded="lg"
        bg={msg.senderId === userInfo?.id ? "teal.500" : "white"}
        color={msg.senderId === userInfo?.id ? "white" : "gray.800"}
        boxShadow={msg.senderId === userInfo?.id ? "none" : "sm"}
      >
        {msg.content?.type == "text" && (
          <Text fontSize="md">{renderMessage(msg.content.text)}</Text>
        )}

        {/* File type */}
        {msg.content?.type === "file" ||
          (msg.content?.type === "image" &&
            !JSON.parse(msg.content.text).mimeType.startsWith("image/") && (
              <Flex
                align="center"
                gap={3}
                p={2}
                bg={msg.senderId === userInfo?.id ? "teal.600" : "gray.100"}
                rounded="md"
              >
                {/* File icon */}
                <Box
                  bg={msg.senderId === userInfo?.id ? "teal.400" : "gray.300"}
                  p={2}
                  rounded="md"
                >
                  📄
                </Box>

                {/* File info */}
                <Box>
                  <Text fontSize="sm" fontWeight="semibold">
                    {JSON.parse(msg.content.text).name}
                  </Text>
                  <Text fontSize="xs" opacity={0.7}>
                    {formatFileSize(JSON.parse(msg.content.text).size)}
                  </Text>
                </Box>

                {/* Download */}
                <IconButton
                  aria-label="Download file"
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    downloadFile(
                      JSON.parse(msg.content.text).url,
                      JSON.parse(msg.content.text).name
                    )
                  }
                >
                  <Download size={10} />
                </IconButton>
              </Flex>
            ))}
        {msg.content?.type === "image" &&
          JSON.parse(msg.content.text).mimeType.startsWith("image/") && (
            <Flex align="center" gap={3} rounded="md">
              <ImageMsg
                imageUrl={JSON.parse(msg.content.text).url}
                fileName={JSON.parse(msg.content.text).name}
                isSender={msg.senderId === userInfo?.id}
              />
            </Flex>
          )}
        <Text
          fontSize="xs"
          color={msg.senderId === userInfo?.id ? "teal.100" : "gray.500"}
          mt={1}
          textAlign="right"
        >
          {handleTime(msg.createdAt)}
          {msg.content.isSafe == false && msg.senderId === userInfo?.id && (
            <IconButton
              bgColor={"transparent"}
              size={"xs"}
              color={"red.500"}
              fontWeight={"bolder"}
            >
              <Ban />
            </IconButton>
          )}
        </Text>
        {/* Scroll anchor */}
        <div ref={bottomRef} />
      </Box>
    </Flex>
  );
};
