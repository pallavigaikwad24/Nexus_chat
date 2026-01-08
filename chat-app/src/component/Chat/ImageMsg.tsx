import { useState } from "react";
import { Box, Image, IconButton, Spinner } from "@chakra-ui/react";
import { Download } from "lucide-react";
import { downloadFile } from "@/util/downloadFile";

interface ImageMsgProps {
  imageUrl: string;
  fileName: string;
  isSender: boolean;
}

export const ImageMsg = ({ imageUrl, fileName, isSender }: ImageMsgProps) => {
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      await downloadFile(imageUrl, fileName);
      setIsDownloaded(true);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Box position="relative" width="250px" borderRadius="lg" overflow="hidden">
      {/* Image */}
      <Image
        src={imageUrl}
        alt="chat image"
        width="100%"
        height="auto"
        filter={!isSender ? (isDownloaded ? "none" : "blur(15px)") : "none"}
        transition="filter 0.3s ease"
      />

      {/* Overlay */}
      {!isDownloaded && !isSender && (
        <Box
          position="absolute"
          inset={0}
          bg="rgba(0,0,0,0.35)"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <IconButton
            aria-label="Download image"
            colorScheme="whiteAlpha"
            size="lg"
            rounded="full"
            onClick={handleDownload}
          >
            {isDownloading ? <Spinner /> : <Download />}
          </IconButton>
        </Box>
      )}
    </Box>
  );
};
