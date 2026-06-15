import { getImageUrl } from "@/lib/getImageUrl";

import Image from "next/image";
import { motion } from "framer-motion";

import Iconbtn from "../Iconbtn";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaSnapchatGhost } from "react-icons/fa";
import Link from "next/link";

const ReviewParagraph = ({ reviews, activeReview }) => {
  let currentReview = reviews.find((review) => review.id == activeReview);

  return (
    <div className="flex flex-col items-center">
      <Image
        src={getImageUrl(currentReview.asset.url)}
        alt={currentReview.asset.alt}
        height={currentReview.asset.height}
        width={currentReview.asset.width}
      ></Image>
      <h2 className="text-xl mt-10">{currentReview.name}</h2>
      <p className="text-base md:text-lg max-w-200 text-center mt-5 text-pretty mx-4">
        {currentReview.content}
      </p>
      <div className="flex gap-5 my-10">
        <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
          <Link href={currentReview.facebook}>
            <Iconbtn icon={FaFacebookF}></Iconbtn>
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
          <Link href={currentReview.twitter}>
            <Iconbtn icon={FaTwitter}></Iconbtn>
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
          <Link href={"https://www.snapchat.com/"}>
            <Iconbtn icon={FaSnapchatGhost}></Iconbtn>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ReviewParagraph;
