// "use client";
// import { useEffect } from "react";
// import { pubnub } from "@/util/pubnubClient";

// interface MessageListenerProps {
//   channel: string;
//   onMessage: (message: any) => void;
// }

// export default function MessageListener({
//   channel,
//   onMessage,
// }: MessageListenerProps) {
//   useEffect(() => {
//     // Subscribe to channel
//     pubnub.subscribe({ channels: [channel] });

//     // Listen for messages
//     const listener = {
//       message: (event: any) => {
//         console.log("New message:", event.message);
//         onMessage(event.message);
//       },
//     };

//     pubnub.addListener(listener);

//     // Cleanup on unmount
//     return () => {
//       pubnub.removeListener(listener);
//       pubnub.unsubscribeAll();
//     };
//   }, [channel]);

//   return null; // no UI
// }
