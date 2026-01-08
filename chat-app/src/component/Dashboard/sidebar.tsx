"use client";
import { SidebarProps, userContactInfoInterface } from "@/util/typeFile";
import {
  Box,
  Flex,
  Heading,
  Icon,
  IconButton,
  Image,
  Input,
  Text,
} from "@chakra-ui/react";
import { MoreVertical, Plus, PlusCircle, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import NewContact from "../NewContact";
import InviteDialog from "../Invite";

const Sidebar: React.FC<SidebarProps> = ({
  isSidebarOpen,
  contacts,
  selectedChat,
  setSelectedChat,
}) => {
  const [search, setSearch] = useState<string>("");
  const [openOption, setOpenOption] = useState<boolean>(false);
  const [contactFormOpen, setContactFormOpen] = useState<boolean>(false);
  const [showInviteDialog, setShowInviteDialog] = useState<boolean>(false);
  const [inviteContact, setInviteContact] =
    useState<userContactInfoInterface | null>(null);
  const route = useRouter();

  const filterContacts = useMemo(() => {
    const value = search.toLowerCase().trim();
    if (!value) return contacts.filter((contact) => contact.linkedUserId);
    return contacts.filter((contact) =>
      contact.name?.toLowerCase().includes(value)
    );
  }, [search, contacts]);

  const inviteContacts = useMemo(() => {
    return contacts.filter((contact) => !contact.linkedUserId);
  }, [filterContacts]);

  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
        setOpenOption(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const onClickLogout = async () => {
    setOpenOption(false);
    route.push("/logout");
  };

  return (
    <>
      {/* Sidebar - Contacts List */}
      <div
        className={`${
          isSidebarOpen ? "w-full md:w-96" : "w-0"
        } md:block bg-white border-r border-gray-200 flex flex-col transition-all duration-300 overflow-hidden`}
      >
        {/* Sidebar Header */}
        <Box bg="gray.50" p={4} borderBottom="1px" borderColor="gray.200">
          <Flex
            align="center"
            justify="space-between"
            position={"relative"}
            mb={4}
          >
            <Flex align="center" gap={3}>
              <Box
                w={10}
                h={10}
                bgGradient="linear(to-br, teal.400, teal.600)"
                borderRadius="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                color="white"
                fontSize="xl"
              >
                &#128100;
              </Box>
              <Text fontWeight="semibold" color="gray.800">
                Chats
              </Text>
            </Flex>
            <Flex gap={5}>
              <IconButton
                bgColor={"teal.500"}
                rounded={"50%"}
                aria-label="Add contact"
                variant="ghost"
                fontWeight={900}
                color="green.300"
                _hover={{ color: "green.600" }}
                size="md"
                onClick={() => setContactFormOpen(!contactFormOpen)}
              >
                <Plus />
              </IconButton>
              <IconButton
                aria-label="More options"
                variant="ghost"
                color="gray.600"
                _hover={{ color: "gray.800" }}
                size="sm"
                onClick={() => setOpenOption(!openOption)}
              >
                <MoreVertical size={20} />
              </IconButton>
            </Flex>

            {openOption && isSidebarOpen && (
              <Box
                ref={boxRef}
                position="absolute"
                top={10}
                right={4}
                zIndex={1}
                bg="white"
                borderRadius="md"
                boxShadow="lg"
                px={3}
                py={2}
                minW="120px"
              >
                <Box
                  as="button"
                  w="100%"
                  textAlign="left"
                  fontSize="sm"
                  color="red.500"
                  fontWeight="medium"
                  px={2}
                  py={1}
                  borderRadius="md"
                  _hover={{
                    bg: "red.50",
                  }}
                  onClick={() => onClickLogout()}
                >
                  Logout
                </Box>
              </Box>
            )}
          </Flex>

          {/* Search Bar */}
          <Box position="relative">
            <Icon
              as={Search}
              position="absolute"
              left={3}
              top="50%"
              transform="translateY(-50%)"
              color="gray.400"
              boxSize={4.5}
              zIndex={1}
            />
            <Input
              onChange={(e) => setSearch(e.target.value)}
              value={search}
              type="text"
              placeholder="Search or start new chat"
              pl={10}
              pr={4}
              py={2}
              bg="white"
              border="1px"
              borderColor="gray.200"
              borderRadius="lg"
              _focus={{
                borderColor: "teal.500",
                outline: "none",
              }}
            />
          </Box>
        </Box>

        {/* Contacts List */}
        <Box flex={1} overflowY="auto">
          {filterContacts.map((contact: userContactInfoInterface) => (
            <Box
              key={contact.id}
              onClick={() =>
                contact?.linkedUser
                  ? setSelectedChat(contact)
                  : (setShowInviteDialog(true), setInviteContact(contact))
              }
              display="flex"
              alignItems="center"
              p={4}
              cursor="pointer"
              _hover={{ bg: "gray.50" }}
              transition="background-color 0.2s"
              bg={
                selectedChat?.linkedUser?.id === contact.id
                  ? "gray.100"
                  : "transparent"
              }
            >
              <Box position="relative">
                <Box
                  w={12}
                  h={12}
                  borderRadius="full"
                  border="1px"
                  borderColor="gray.200"
                  overflow="hidden"
                >
                  <Image
                    src={`profile/${
                      contact?.linkedUser?.profilePicture
                        ? contact.linkedUser.profilePicture
                        : "default.png"
                    }`}
                    alt="profile"
                    w="full"
                    h="full"
                    objectFit="cover"
                  />
                </Box>
              </Box>
              <Box flex={1} ml={3} minW={0}>
                <Flex align="center" justify="space-between">
                  <Heading
                    as="h3"
                    size="sm"
                    fontWeight="semibold"
                    color="gray.900"
                  >
                    {contact.name}
                  </Heading>
                  {/* <Text fontSize="xs" color="gray.500">
                    {handleDateTime(contact.createdAt)}
                  </Text> */}
                </Flex>
                <Flex align="center" justify="space-between">
                  {/* Uncomment if needed
            <Text fontSize="sm" color="gray.600" noOfLines={1}>
              {contact.lastMessage}
            </Text>
            {contact.unread > 0 && (
              <Badge
                ml={2}
                bg="teal.500"
                color="white"
                fontSize="xs"
                w={5}
                h={5}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                {contact.unread}
              </Badge>
            )}
            */}
                </Flex>
              </Box>
            </Box>
          ))}
        </Box>

        <hr />
        {/* Invite Contacts List */}
        <Box flex={1} overflowY="auto">
          {inviteContacts.map((contact) => (
            <Box
              key={contact.id}
              onClick={() => {
                setShowInviteDialog(true), setInviteContact(contact);
              }}
              display="flex"
              alignItems="center"
              p={4}
              cursor="pointer"
              _hover={{ bg: "gray.50" }}
              transition="background-color 0.2s"
            >
              <Box position="relative">
                <Box
                  w={12}
                  h={12}
                  borderRadius="full"
                  border="1px"
                  borderColor="gray.200"
                  overflow="hidden"
                >
                  <Image
                    src={`profile/default.png`}
                    alt="profile"
                    w="full"
                    h="full"
                    objectFit="cover"
                  />
                </Box>
              </Box>
              <Box flex={1} ml={3} minW={0}>
                <Flex align="center" justify="space-between">
                  <Heading
                    as="h3"
                    size="sm"
                    fontWeight="semibold"
                    color="gray.900"
                  >
                    {contact.name}
                  </Heading>
                  <Text color={"teal.500"}>invite</Text>
                </Flex>
              </Box>
            </Box>
          ))}
        </Box>
      </div>
      {contactFormOpen && (
        <Flex
          position="fixed"
          inset={0}
          align="center"
          justify="center"
          bg="blackAlpha.600"
          backdropFilter="blur(5px)"
          zIndex="overlay"
        >
          <NewContact
            setContactFormOpen={setContactFormOpen}
            contactFormOpen={contactFormOpen}
          />
        </Flex>
      )}

      {showInviteDialog && (
        <Flex
          position="fixed"
          inset={0}
          align="center"
          justify="center"
          bg="blackAlpha.600"
          backdropFilter="blur(5px)"
          zIndex="overlay"
        >
          <InviteDialog
            setShowInviteDialog={setShowInviteDialog}
            contact={inviteContact}
          />
        </Flex>
      )}
    </>
  );
};

export default Sidebar;
