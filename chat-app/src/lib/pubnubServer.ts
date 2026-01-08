import PubNub from "pubnub";

const publishKey = process.env.NEXT_PUBLIC_PUBNUB_PUBLISH_KEY!;
const subscribeKey = process.env.NEXT_PUBLIC_PUBNUB_SUBSCRIBE_KEY!;
const secretKey = process.env.PUBNUB_SECRET_KEY!;

export const pubnubInstance = new PubNub({
  publishKey,
  subscribeKey,
  secretKey,
  userId: "server-publisher", // required by newer SDKs
});
