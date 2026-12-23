import Link from "next/link";
import { Data } from "./data";

const Page = () => {
  return (
    <div>
      Home
      <br /><br />

      <div className="flex flex-col gap-[10px]">
        {Data.map((user: any) => (
          <Link href={`/${user.id}`} className="p-[20px] border-2 border-white flex flex-col justify-between gap-[10px]" key={user.id}>
            <h1>{user.name}</h1>
            <p>{user.age}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Page;
