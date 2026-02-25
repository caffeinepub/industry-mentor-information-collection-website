import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type Mentor, ExternalBlob } from '../backend';

export function useGetAllMentors() {
  const { actor, isFetching } = useActor();

  return useQuery<Mentor[]>({
    queryKey: ['mentors'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMentors();
    },
    enabled: !!actor && !isFetching,
  });
}

interface AddMentorParams {
  id: string;
  name: string;
  contact: string;
  email: string;
  organizationName: string;
  totalExperience: bigint;
  role: string;
  bankProof: ExternalBlob;
  panCard: ExternalBlob;
}

export function useAddMentor() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: AddMentorParams) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addMentor(
        params.id,
        params.name,
        params.contact,
        params.email,
        params.organizationName,
        params.totalExperience,
        params.role,
        params.bankProof,
        params.panCard
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mentors'] });
    },
  });
}
