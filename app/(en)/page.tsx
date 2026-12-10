import LangRedirect from "@/components/LangRedirect";
import { Page } from "@/components/Page";

export default function Home() {
  return (
    <>
      <LangRedirect />
      <Page lang="en" />
    </>
  );
}
