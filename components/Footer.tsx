import { contact } from "@/data";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1160px] px-8 py-6 font-mono text-[13px] text-muted">
        {contact.footerNote}
      </div>
    </footer>
  );
};

export default Footer;
