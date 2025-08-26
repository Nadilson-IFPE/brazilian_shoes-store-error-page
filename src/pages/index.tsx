import { Roboto } from "next/font/google";
import ErrorCard from "@/components/ErrorCard";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${roboto.className} w-full bg-[#171717] font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20`}
    >
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">

        <ErrorCard />
        
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://www.netshoes.com.br/busca?nsCat=Natural&q=t%C3%AAnis%20mizuno"
          target="_blank"
          rel="noopener noreferrer"
        >
          
          Clique para ver a página original
        </a>
      </footer>
    </div>
  );
}
