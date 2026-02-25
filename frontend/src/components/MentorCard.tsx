import { useState } from 'react';
import { type Mentor } from '../backend';
import { Mail, Phone, Building2, Briefcase, Award, FileText, Download, Eye, X } from 'lucide-react';

interface MentorCardProps {
  mentor: Mentor;
}

export default function MentorCard({ mentor }: MentorCardProps) {
  const [viewingDocument, setViewingDocument] = useState<'bankProof' | 'panCard' | null>(null);

  const handleViewDocument = (type: 'bankProof' | 'panCard') => {
    setViewingDocument(type);
  };

  const handleDownloadDocument = (blob: any, filename: string) => {
    const url = blob.getDirectURL();
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 border-b border-border">
          <h3 className="text-xl font-bold mb-1">{mentor.name}</h3>
          <p className="text-sm text-muted-foreground">{mentor.role}</p>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Mail className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                <p className="text-sm font-medium truncate">{mentor.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground mb-0.5">Contact</p>
                <p className="text-sm font-medium">{mentor.contact}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-secondary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground mb-0.5">Organization</p>
                <p className="text-sm font-medium truncate">{mentor.organizationName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Award className="h-4 w-4 text-secondary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground mb-0.5">Experience</p>
                <p className="text-sm font-medium">
                  {mentor.totalExperience.toString()} {Number(mentor.totalExperience) === 1 ? 'year' : 'years'}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium">Verification Documents</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Bank Proof</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewDocument('bankProof')}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                  <button
                    onClick={() => handleDownloadDocument(mentor.bankProof, `${mentor.name}-bank-proof`)}
                    className="flex items-center justify-center px-3 py-2 text-xs font-medium rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">PAN Card</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewDocument('panCard')}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                  <button
                    onClick={() => handleDownloadDocument(mentor.panCard, `${mentor.name}-pan-card`)}
                    className="flex items-center justify-center px-3 py-2 text-xs font-medium rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {viewingDocument && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setViewingDocument(null)}
        >
          <div
            className="bg-card rounded-xl border border-border shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-semibold">
                {viewingDocument === 'bankProof' ? 'Bank Proof' : 'PAN Card'} - {mentor.name}
              </h3>
              <button
                onClick={() => setViewingDocument(null)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 bg-muted/30">
              <img
                src={
                  viewingDocument === 'bankProof'
                    ? mentor.bankProof.getDirectURL()
                    : mentor.panCard.getDirectURL()
                }
                alt={viewingDocument === 'bankProof' ? 'Bank Proof' : 'PAN Card'}
                className="max-w-full h-auto mx-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
