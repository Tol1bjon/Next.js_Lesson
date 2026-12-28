import axios from 'axios';
import { API } from './API';

const Page = async() => {
  'use cache'
  const {data} = await axios.get(API)

  return (
    <div className='flex flex-col gap-[20px] m-[20px]'>
      {data?.data.map((user: any) => (
        <div className='flex flex-col gap-[10px] p-[25px] border border-white rounded-3xl items-start' key={user.id}>
          <h1>{user.name}</h1>
          <h2>{user.age}</h2>
          <h2>{user.status ? "ACTIVE" : "INACTIVE"}</h2>
          <button className='bg-[red] p-[3px] rounded-2xl px-[10px]'>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Page;
