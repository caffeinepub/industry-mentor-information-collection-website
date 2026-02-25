import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

actor {
  include MixinStorage();

  type Mentor = {
    name : Text;
    contact : Text;
    email : Text;
    organizationName : Text;
    totalExperience : Nat;
    role : Text;
    bankProof : Storage.ExternalBlob;
    panCard : Storage.ExternalBlob;
  };

  let mentors = Map.empty<Text, Mentor>();

  public shared ({ caller }) func addMentor(id : Text, name : Text, contact : Text, email : Text, organizationName : Text, totalExperience : Nat, role : Text, bankProof : Storage.ExternalBlob, panCard : Storage.ExternalBlob) : async () {
    if (mentors.containsKey(id)) { Runtime.trap("Mentor with this ID already exists") };
    let mentor : Mentor = {
      name;
      contact;
      email;
      organizationName;
      totalExperience;
      role;
      bankProof;
      panCard;
    };
    mentors.add(id, mentor);
  };

  public query ({ caller }) func getAllMentors() : async [Mentor] {
    mentors.values().toArray();
  };
};
