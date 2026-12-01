import { contactBlocksData } from "../../assets/database/contactInfo.js";
import { BlockContact } from "./BlockContact";
import "./InfoBlocks.css";

export const InfoBlocks = () => {
  return (
    <div className="info-blocks-container">
      {contactBlocksData.map((block) => (
        <BlockContact
          key={block.id}
          title={block.title}
          text={block.text}
          icon={block.icon}
          href={block.href}
        />
      ))}
    </div>
  );
};
    