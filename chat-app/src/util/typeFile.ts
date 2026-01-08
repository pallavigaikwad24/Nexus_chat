export interface userInfoInterface {
  id: string;
  name: string | null;
  email: string | null;
  createdAt: string | Date;
  countryCode: string;
  mobile: string;
  profilePicture: string | null;
  lastName: string | null;
  isVerified: boolean;
}

export interface userContactInfoInterface {
  id: string;
  ownerUserId: string;
  phone: string;
  name: string;
  linkedUserId: string | null;
  isDeleted: boolean;
  createdAt: string | Date;
  linkedUser: userInfoInterface;
}

export type SidebarProps = {
  isSidebarOpen: boolean;
  contacts: userContactInfoInterface[];
  selectedChat: userContactInfoInterface | null;
  setSelectedChat: (value: userContactInfoInterface | null) => void;
};

export type contentType = {
  text: string;
  type: string;
  isSafe: boolean;
};

export type chatType = {
  id: string | null;
  senderId: string;
  receiverId: string;
  content: contentType;
  createdAt: string;
  isDeleted: boolean;
};
