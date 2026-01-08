export const handleDateTime = (date: string | Date): string => {
  const time = new Date(date);
  const now = new Date();
  const diff = now.getTime() - time.getTime();
  const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    const todayTime = time.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return todayTime;
  } else if (diffDays === 1) {
    return "Yesterday";
  } else {
    return time.toLocaleDateString();
  }
};

export const handleTime = (date: string): string => {
  const time = new Date(date);
  const todayTime = time.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return todayTime;
};
