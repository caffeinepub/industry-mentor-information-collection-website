import { useGetAllMentors } from '../hooks/useQueries';
import MentorCard from './MentorCard';
import { Loader2, Users, AlertCircle } from 'lucide-react';

export default function MentorList() {
  const { data: mentors, isLoading, isError, error } = useGetAllMentors();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Loading mentors...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="p-6 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-destructive">Error loading mentors</p>
            <p className="text-sm text-muted-foreground mt-1">
              {error instanceof Error ? error.message : 'Please try again later.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!mentors || mentors.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
            <Users className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No mentors registered yet</h3>
          <p className="text-muted-foreground">
            Start by registering your first mentor using the registration form.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Registered Mentors</h2>
        <p className="text-muted-foreground">
          Browse our directory of {mentors.length} industry {mentors.length === 1 ? 'expert' : 'experts'}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mentors.map((mentor, index) => (
          <MentorCard key={index} mentor={mentor} />
        ))}
      </div>
    </div>
  );
}
