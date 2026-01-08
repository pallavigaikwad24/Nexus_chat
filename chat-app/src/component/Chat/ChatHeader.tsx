import { userContactInfoInterface } from "@/util/typeFile";
import {
  Flex,
  Box,
  Heading,
  Avatar,
  HStack,
  IconButton,
} from "@chakra-ui/react";
import { Menu, Phone, PhoneCall, Video } from "lucide-react";

interface ChatHeaderProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  selectedChat: userContactInfoInterface;
}

export const ChatHeader = ({
  isSidebarOpen,
  setIsSidebarOpen,
  selectedChat,
}: ChatHeaderProps) => {
  return (
    <>
      <Flex
        bg="white"
        borderBottom="1px"
        borderColor="gray.200"
        px={4}
        py={2}
        align="center"
        justify="space-between"
      >
        <HStack gap={3}>
          <IconButton
            display={{ base: "flex", md: "none" }}
            variant="ghost"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </IconButton>
          <Avatar.Root size="md">
            <Avatar.Image
              src={`/profile/${selectedChat.linkedUser.profilePicture}`}
            />
            <Avatar.Fallback />
          </Avatar.Root>
          <Box>
            <Heading size="sm" color="gray.900">
              {selectedChat.name}
            </Heading>
            {/* <Text fontSize="xs" color="gray.500">
                    {onlineUsers[selectedChat.id]
                      ? "Online"
                      : lastSeen[selectedChat.id]
                      ? `Last seen ${handleTime(lastSeen[selectedChat.id])}`
                      : "Offline"}
                  </Text> */}
          </Box>
        </HStack> 
        <Box>
          <IconButton
            bgColor={"transparent"}
            color={"teal.600"}
            aria-label="Phone Call"
            size={"xl"}
            _hover={{ bgColor: "gray.100" }}
          >
            <Phone />
          </IconButton>
          <IconButton
            bgColor={"transparent"}
            color={"teal.600"}
            mr={"20px"}
            aria-label="Phone Call"
            size={"xl"}
            _hover={{ bgColor: "gray.100" }}
          >
            <Video />
          </IconButton>
        </Box>
      </Flex>
    </>
  );
};
