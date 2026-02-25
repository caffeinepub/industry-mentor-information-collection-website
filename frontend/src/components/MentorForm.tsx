import { useState } from 'react';
import { useAddMentor } from '../hooks/useQueries';
import { Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { ExternalBlob } from '../backend';

interface FormData {
  name: string;
  contact: string;
  email: string;
  organizationName: string;
  totalExperience: string;
  role: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  email?: string;
  organizationName?: string;
  totalExperience?: string;
  role?: string;
  bankProof?: string;
  panCard?: string;
}

export default function MentorForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    contact: '',
    email: '',
    organizationName: '',
    totalExperience: '',
    role: '',
  });

  const [bankProofFile, setBankProofFile] = useState<File | null>(null);
  const [panCardFile, setPanCardFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [uploadProgress, setUploadProgress] = useState<{ bankProof: number; panCard: number }>({
    bankProof: 0,
    panCard: 0,
  });

  const addMentorMutation = useAddMentor();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact number is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.organizationName.trim()) {
      newErrors.organizationName = 'Organization name is required';
    }

    if (!formData.totalExperience.trim()) {
      newErrors.totalExperience = 'Total experience is required';
    } else if (isNaN(Number(formData.totalExperience)) || Number(formData.totalExperience) < 0) {
      newErrors.totalExperience = 'Experience must be a positive number';
    }

    if (!formData.role.trim()) {
      newErrors.role = 'Role is required';
    }

    if (!bankProofFile) {
      newErrors.bankProof = 'Bank proof document is required';
    }

    if (!panCardFile) {
      newErrors.panCard = 'PAN card document is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'bankProof' | 'panCard') => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          [type]: 'Please upload a PDF or image file (JPEG, JPG, PNG)',
        }));
        return;
      }

      if (type === 'bankProof') {
        setBankProofFile(file);
        setErrors((prev) => ({ ...prev, bankProof: undefined }));
      } else {
        setPanCardFile(file);
        setErrors((prev) => ({ ...prev, panCard: undefined }));
      }
    }
  };

  const fileToBytes = (file: File): Promise<Uint8Array<ArrayBuffer>> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        resolve(new Uint8Array(arrayBuffer) as Uint8Array<ArrayBuffer>);
      };
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const bankProofBytes = await fileToBytes(bankProofFile!);
      const panCardBytes = await fileToBytes(panCardFile!);

      const bankProofBlob = ExternalBlob.fromBytes(bankProofBytes).withUploadProgress((percentage) => {
        setUploadProgress((prev) => ({ ...prev, bankProof: percentage }));
      });

      const panCardBlob = ExternalBlob.fromBytes(panCardBytes).withUploadProgress((percentage) => {
        setUploadProgress((prev) => ({ ...prev, panCard: percentage }));
      });

      const mentorId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      await addMentorMutation.mutateAsync({
        id: mentorId,
        name: formData.name,
        contact: formData.contact,
        email: formData.email,
        organizationName: formData.organizationName,
        totalExperience: BigInt(formData.totalExperience),
        role: formData.role,
        bankProof: bankProofBlob,
        panCard: panCardBlob,
      });

      // Reset form
      setFormData({
        name: '',
        contact: '',
        email: '',
        organizationName: '',
        totalExperience: '',
        role: '',
      });
      setBankProofFile(null);
      setPanCardFile(null);
      setUploadProgress({ bankProof: 0, panCard: 0 });
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Register New Mentor</h2>
        <p className="text-muted-foreground">
          Add a new industry mentor to our directory with their professional details and verification documents.
        </p>
      </div>

      {addMentorMutation.isSuccess && (
        <div className="mb-6 p-4 rounded-lg bg-secondary/20 border border-secondary flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-secondary-foreground">Mentor registered successfully!</p>
            <p className="text-sm text-muted-foreground mt-1">
              The mentor has been added to the directory.
            </p>
          </div>
        </div>
      )}

      {addMentorMutation.isError && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-destructive">Error registering mentor</p>
            <p className="text-sm text-muted-foreground mt-1">
              {addMentorMutation.error instanceof Error
                ? addMentorMutation.error.message
                : 'Please try again later.'}
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card rounded-xl border border-border shadow-sm p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.name ? 'border-destructive' : 'border-input'
                  } bg-background focus:outline-none focus:ring-2 focus:ring-ring`}
                  placeholder="Enter full name"
                />
                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact" className="block text-sm font-medium mb-2">
                  Contact Number <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.contact ? 'border-destructive' : 'border-input'
                  } bg-background focus:outline-none focus:ring-2 focus:ring-ring`}
                  placeholder="Enter contact number"
                />
                {errors.contact && <p className="text-sm text-destructive mt-1">{errors.contact}</p>}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.email ? 'border-destructive' : 'border-input'
                  } bg-background focus:outline-none focus:ring-2 focus:ring-ring`}
                  placeholder="Enter email address"
                />
                {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-semibold mb-4">Professional Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="organizationName" className="block text-sm font-medium mb-2">
                  Organization Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="organizationName"
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.organizationName ? 'border-destructive' : 'border-input'
                  } bg-background focus:outline-none focus:ring-2 focus:ring-ring`}
                  placeholder="Enter organization name"
                />
                {errors.organizationName && (
                  <p className="text-sm text-destructive mt-1">{errors.organizationName}</p>
                )}
              </div>

              <div>
                <label htmlFor="role" className="block text-sm font-medium mb-2">
                  Role/Position <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.role ? 'border-destructive' : 'border-input'
                  } bg-background focus:outline-none focus:ring-2 focus:ring-ring`}
                  placeholder="Enter role or position"
                />
                {errors.role && <p className="text-sm text-destructive mt-1">{errors.role}</p>}
              </div>

              <div>
                <label htmlFor="totalExperience" className="block text-sm font-medium mb-2">
                  Total Experience (years) <span className="text-destructive">*</span>
                </label>
                <input
                  type="number"
                  id="totalExperience"
                  name="totalExperience"
                  value={formData.totalExperience}
                  onChange={handleInputChange}
                  min="0"
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.totalExperience ? 'border-destructive' : 'border-input'
                  } bg-background focus:outline-none focus:ring-2 focus:ring-ring`}
                  placeholder="Enter years of experience"
                />
                {errors.totalExperience && (
                  <p className="text-sm text-destructive mt-1">{errors.totalExperience}</p>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-semibold mb-4">Verification Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bankProof" className="block text-sm font-medium mb-2">
                  Bank Proof <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="bankProof"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, 'bankProof')}
                    className="hidden"
                  />
                  <label
                    htmlFor="bankProof"
                    className={`flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg border-2 border-dashed ${
                      errors.bankProof ? 'border-destructive' : 'border-input'
                    } bg-background hover:bg-muted/50 cursor-pointer transition-colors`}
                  >
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {bankProofFile ? bankProofFile.name : 'Upload bank proof'}
                    </span>
                  </label>
                </div>
                {uploadProgress.bankProof > 0 && uploadProgress.bankProof < 100 && (
                  <div className="mt-2">
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${uploadProgress.bankProof}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Uploading... {uploadProgress.bankProof}%
                    </p>
                  </div>
                )}
                {errors.bankProof && <p className="text-sm text-destructive mt-1">{errors.bankProof}</p>}
                <p className="text-xs text-muted-foreground mt-1">PDF, JPEG, JPG, or PNG</p>
              </div>

              <div>
                <label htmlFor="panCard" className="block text-sm font-medium mb-2">
                  PAN Card <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="panCard"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, 'panCard')}
                    className="hidden"
                  />
                  <label
                    htmlFor="panCard"
                    className={`flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg border-2 border-dashed ${
                      errors.panCard ? 'border-destructive' : 'border-input'
                    } bg-background hover:bg-muted/50 cursor-pointer transition-colors`}
                  >
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {panCardFile ? panCardFile.name : 'Upload PAN card'}
                    </span>
                  </label>
                </div>
                {uploadProgress.panCard > 0 && uploadProgress.panCard < 100 && (
                  <div className="mt-2">
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${uploadProgress.panCard}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Uploading... {uploadProgress.panCard}%
                    </p>
                  </div>
                )}
                {errors.panCard && <p className="text-sm text-destructive mt-1">{errors.panCard}</p>}
                <p className="text-xs text-muted-foreground mt-1">PDF, JPEG, JPG, or PNG</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => {
              setFormData({
                name: '',
                contact: '',
                email: '',
                organizationName: '',
                totalExperience: '',
                role: '',
              });
              setBankProofFile(null);
              setPanCardFile(null);
              setErrors({});
            }}
            className="px-6 py-2.5 rounded-lg border border-input bg-background hover:bg-muted transition-colors font-medium"
          >
            Clear Form
          </button>
          <button
            type="submit"
            disabled={addMentorMutation.isPending}
            className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {addMentorMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Registering...
              </>
            ) : (
              'Register Mentor'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
