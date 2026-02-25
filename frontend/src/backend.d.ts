import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Mentor {
    organizationName: string;
    contact: string;
    totalExperience: bigint;
    name: string;
    role: string;
    bankProof: ExternalBlob;
    email: string;
    panCard: ExternalBlob;
}
export interface backendInterface {
    addMentor(id: string, name: string, contact: string, email: string, organizationName: string, totalExperience: bigint, role: string, bankProof: ExternalBlob, panCard: ExternalBlob): Promise<void>;
    getAllMentors(): Promise<Array<Mentor>>;
}
