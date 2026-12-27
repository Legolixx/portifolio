import Socials from "./Socials";

const Footer = () => {
  return (
    <footer className="bg-secondary py-12">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-between">
          <Socials
            containerStyles="flex gap-x-6 mx-auto xl:mx-0 mb-4"
            iconsStyles="text-primary text-[20px] dark:text-white/70 hover:text-black dark:hover:text-primary transition-all"
          />
          <div className="text-muted-foreground">
             &copy; {new Date().getFullYear()} Victor de Jesus Fazekas · São Paulo, SP · Planejamento de serviços, pós-venda e BI.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
