import { Roboto } from "next/font/google";
import ErrorCard from "@/components/ErrorCard";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
    <div
      className={`${roboto.className} w-full bg-[#171717]`}
    >
      <main className="w-full flex flex-col relative justify-center items-center min-h-screen">
        <ErrorCard />
      </main>
    </div>

    {/* <footer className="sticky text-center bottom-0 text-gray-500 p-4">
        <a
          className="hover:underline hover:underline-offset-4"
          href="https://www.netshoes.com.br/busca?nsCat=Natural&q=t%C3%AAnis%20mizuno"
          target="_blank"
          rel="noopener noreferrer"
        >
          
          Clique para ver a página original
        </a>
      </footer>  */}
    </>
  );
}
