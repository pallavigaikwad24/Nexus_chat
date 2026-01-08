"use client";

import React, { useEffect, useRef, useState } from "react";
import { Send, Paperclip, Mic, Camera } from "lucide-react";
import Sidebar from "./sidebar";
import axiosInstance from "@/lib/axiosInstance";
import { chatType, userContactInfoInterface } from "@/util/typeFile";
import { useSelector } from "react-redux";
import { RootState } from "@/Redux/store";
// import { block, For } from "million/react";
import { Flex, Box, HStack, IconButton, Input } from "@chakra-ui/react";
import { createPubnubClient } from "@/util/pubnubClient";
import { handlePostApi } from "@/service/apiHandler";
import EmojiInput from "../Chat/EmojiInput";
import { ChatHeader } from "../Chat/ChatHeader";
import { ChatSpace } from "../Chat/ChatSpace";
import { InitPage } from "../Chat/InitPage";

function Dashboard() {
  const [selectedChat, setSelectedChat] =
    useState<userContactInfoInterface | null>(null);
  const fileRef = useRef<any>(null);
  const imgRef = useRef<any>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<chatType[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const userInfo = useSelector((state: RootState) => state.userInfo).value;
  const [contacts, setContacts] = useState<userContactInfoInterface[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  const [onlineUsers, setOnlineUsers] = useState<Record<string, boolean>>({});
  const [lastSeen, setLastSeen] = useState<Record<string, string>>({});

  // Pubnub Setup
  const pubnubRef = useRef<any>(null);

  const channel =
    userInfo && selectedChat
      ? ["chat", userInfo.id, selectedChat?.linkedUser?.id].sort().join("-")
      : "";

  useEffect(() => {
    const pubnub = createPubnubClient(userInfo.id);
    pubnubRef.current = pubnub;
    const listener = {
      message: (m: any) => {
        const payload = m.message;
        const contentObject = JSON.parse(payload.content);
        const msg: chatType = {
          senderId: payload.senderId,
          receiverId: selectedChat?.linkedUser?.id || " ",
          content: {
            text: contentObject.text,
            type: contentObject.type,
            isSafe: contentObject.isSafe,
          },
          createdAt: new Date().toISOString(),
          id: payload.id || null,
          isDeleted: false,
        };
        setMessages((msgs) => [...msgs, msg]);
      },

      // presence: (p: any) => {
      //   const userId = p.uuid;
      //   console.log("userId::", userId);

      //   if (p.action === "join") {
      //     setOnlineUsers((prev) => ({ ...prev, [userId]: true }));
      //   }

      //   if (p.action === "leave" || p.action === "timeout") {
      //     setOnlineUsers((prev) => ({ ...prev, [userId]: false }));
      //     setLastSeen((prev) => ({
      //       ...prev,
      //       [userId]: new Date().toISOString(),
      //     }));
      //   }
      // },
    };

    pubnub.addListener(listener);
    pubnub.subscribe({ channels: [channel], withPresence: true });

    return () => {
      pubnub.unsubscribeAll();
      pubnub.removeListener(listener);
    };
  }, [channel, userInfo.id]);

  // Auto scrolling
  const handleScrolling = () => {
    const el = containerRef.current;
    if (!el) return;
    const threshold = 80; //80 pxels
    const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setAutoScroll(isNearBottom < threshold);
  };

  // Auto scrolling when allowed
  useEffect(() => {
    if (autoScroll) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, autoScroll]);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await axiosInstance.get("/getContactUsers", {
        params: { userId: userInfo.id },
      });
      const data = await response.data;
      setContacts(data);
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchMessages = async () => {
      const response = await axiosInstance.get("/getMessages", {
        params: {
          senderId: userInfo?.id,
          receiverId: selectedChat?.linkedUser?.id,
        },
      });
      const data = await response.data.messages;
      setMessages(data);
    };
    if (selectedChat) {
      fetchMessages();
    }
  }, [selectedChat]);

  const handleSendMessage = async () => {
    if (message.trim()) {
      setMessage("");
      await handlePostApi("/sendChat", {
        message,
        messageType: "text",
        receiverId: selectedChat?.linkedUser?.id.toString(),
        senderId: userInfo?.id.toString(),
        channel: channel,
      });
    }
  };

  const handleUploadFile = async (
    e: React.ChangeEvent<HTMLInputElement>,
    fileType: string
  ) => {
    if (!e.target.files?.[0]) return;
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append("file", file);
    const result = await handlePostApi("/uploadFile", formData);

    if (!result) return;

    await handlePostApi("/sendChat", {
      message: JSON.stringify({
        url: result.result.url,
        name: file.name,
        size: file.size,
        mimeType: file.type,
      }),
      messageType: fileType,
      receiverId: selectedChat?.linkedUser?.id.toString(),
      senderId: userInfo?.id.toString(),
      channel: channel,
    });
  };

  const inputRef = useRef<HTMLInputElement>(null);
  const handleEmojiSelect = (emoji: string) => {
    const input = inputRef.current;
    if (!input) return;

    const start = input.selectionStart ?? message.length; // Cursor start position
    const end = input.selectionEnd ?? message.length; // Cursor end position

    const updated = message.slice(0, start) + emoji + message.slice(end);
    setMessage(updated);

    // restore cursor position
    requestAnimationFrame(() => {
      input.focus();
    });
  };

  return (
    <>
      <Flex h="100vh" bg="gray.100">
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          contacts={contacts}
          selectedChat={selectedChat}
          setSelectedChat={setSelectedChat}
        />
        {/* Main Chat Area */}
        {selectedChat && Object.keys(selectedChat).length > 0 ? (
          <Flex flex={1} flexDir="column" bg="gray.50">
            {/* Chat Header */}
            <ChatHeader
              isSidebarOpen={isSidebarOpen}
              setIsSidebarOpen={setIsSidebarOpen}
              selectedChat={selectedChat}
            />

            {/* Messages Area */}
            <Box
              ref={containerRef}
              flex={1}
              overflowY="auto"
              p={4}
              gap={4}
              onScroll={handleScrolling}
              backgroundImage={`linear-gradient(
                    rgba(255, 255, 255, 0.4),
                    rgba(255, 255, 255, 0.4)
                  ), 
                  url('/wallpaper/defaultWallpaper.jpg')`}
              backgroundRepeat="repeat"
            >
              {messages &&
                messages.length > 0 &&
                messages.map((msg: chatType) => {
                  const isSender = msg.senderId === userInfo?.id;
                  const isUnsafe = msg.content.isSafe === false;

                  // If message is unsafe AND current user is NOT the sender → hide it
                  if (isUnsafe && !isSender) {
                    return null;
                  }
                  return (
                    <Flex
                      key={msg.id}
                      justify={
                        msg.senderId === userInfo?.id
                          ? "flex-end"
                          : "flex-start"
                      }
                    >
                      <ChatSpace
                        msg={msg}
                        userInfo={userInfo}
                        bottomRef={bottomRef}
                      />
                    </Flex>
                  );
                })}
            </Box>

            {/* Message Input */}
            <Box bg="white" borderTop="1px" borderColor="gray.200" p={4}>
              <HStack gap={1} align="center">
                {/* Emoji Input */}
                <EmojiInput onEmojiSelect={handleEmojiSelect} />

                <IconButton
                  variant="ghost"
                  onClick={() => imgRef.current?.click()}
                  size={"md"}
                >
                  <Camera />
                  <Input
                    type="file"
                    accept="image/*"
                    hidden
                    ref={imgRef}
                    onChange={(e) => handleUploadFile(e, "image")}
                  />
                </IconButton>
                <IconButton
                  variant="ghost"
                  onClick={() => fileRef.current?.click()}
                  size={"md"}
                >
                  <Paperclip />
                  <Input
                    type="file"
                    hidden
                    ref={fileRef}
                    onChange={(e) => handleUploadFile(e, "file")}
                  />
                </IconButton>
                <Input
                  ref={inputRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyUp={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type a message"
                  bg="gray.100"
                  borderRadius="full"
                  height="45px"
                  fontSize={"md"}
                  _focus={{ bg: "gray.200", outline: "none" }}
                />
                {message.trim() ? (
                  <IconButton
                    onClick={handleSendMessage}
                    bg="teal.500"
                    color="white"
                    _hover={{ bg: "teal.600" }}
                    rounded="full"
                    aria-label="Send message"
                  >
                    <Send size={20} />
                  </IconButton>
                ) : (
                  <IconButton variant="ghost">
                    <Mic size={24} />
                  </IconButton>
                )}
              </HStack>
            </Box>
          </Flex>
        ) : (
          <InitPage />
        )}
      </Flex>
    </>
  );
}

export default Dashboard;
