import { CreateOutletOutput } from '@/features/outlet/validations/createOutletSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PostNewOutlet(data: CreateOutletOutput) {
  const res = await axiosInstance.post('/outlets/create', data);

  return res?.data?.data;
}
