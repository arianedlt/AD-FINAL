import { useState } from "react";
import ProfileInformation from "../components/profile/ProfileInformation.jsx";
import EditProfileForm from "../components/profile/EditProfileForm.jsx";
import ChangePassword from "../components/profile/ChangePassword.jsx";

export default function Profile({ profile, onSave }) {
  const [editing, setEditing] = useState(false);

  return (
    <>
      <header className="page-header">
        <div><p className="eyebrow">Account</p><h1>Profile</h1></div>
      </header>
      {editing
        ? <EditProfileForm
            profile={profile}
            onCancel={() => setEditing(false)}
            onSave={(updatedProfile) => {
              onSave(updatedProfile);
              setEditing(false);
            }}
          />
        : <ProfileInformation profile={profile} onEdit={() => setEditing(true)} />}
      <ChangePassword />
    </>
  );
}
